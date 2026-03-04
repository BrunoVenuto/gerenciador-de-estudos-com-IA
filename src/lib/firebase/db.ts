import {
    collection,
    doc,
    setDoc,
    getDoc,
    getDocs,
    query,
    where,
    orderBy,
    updateDoc,
    serverTimestamp,
    Timestamp,
    addDoc,
    limit
} from 'firebase/firestore';
import { db } from './client';
import { Material, AIContent, Flashcard, QuizItem, FlashcardData } from './types';
import { calculateNextReview, getInitialSRSData } from '../srs/algorithm';

export const materialsRef = collection(db, 'materials');
export const contentsRef = collection(db, 'contents');
export const flashcardsRef = collection(db, 'flashcards');
export const reviewsRef = collection(db, 'reviews');

/** MATERIAL FUNCTIONS */

export async function createMaterial(data: Omit<Material, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = doc(materialsRef);
    await setDoc(docRef, {
        ...data,
        id: docRef.id,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });
    return docRef.id;
}

export async function getUserMaterials(userId: string): Promise<Material[]> {
    const q = query(
        materialsRef,
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
    );
    const sn = "ap" // TODO snapshot
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as Material);
}

export async function getMaterial(id: string): Promise<Material | null> {
    const docRef = doc(materialsRef, id);
    const snapshot = await getDoc(docRef);
    return snapshot.exists() ? (snapshot.data() as Material) : null;
}

export async function updateMaterialStatus(id: string, status: Material['status'], errorMsg?: string): Promise<void> {
    const docRef = doc(materialsRef, id);
    await updateDoc(docRef, {
        status,
        ...(errorMsg ? { errorMessage: errorMsg } : {}),
        updatedAt: serverTimestamp()
    });
}

/** AI CONTENT FUNCTIONS */

export async function saveAIContent(materialId: string, content: Partial<AIContent>, flashcardsData: FlashcardData[], userId: string): Promise<void> {
    // Save summary and quiz
    const contentRef = doc(contentsRef, materialId);
    await setDoc(contentRef, {
        ...content,
        id: materialId,
        materialId,
        createdAt: serverTimestamp()
    });

    // Save individual flashcards with SRS data
    for (const cardData of flashcardsData) {
        const cardRef = doc(flashcardsRef);

        // Next review date is now for new cards
        const now = new Date();

        const flashcard: Omit<Flashcard, 'createdAt' | 'updatedAt'> = {
            id: cardRef.id,
            userId,
            materialId,
            ...cardData,
            srs: {
                ...getInitialSRSData(),
                dueDate: Timestamp.fromDate(now),
            }
        };

        await setDoc(cardRef, {
            ...flashcard,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });
    }
}

export async function getAIContent(materialId: string): Promise<AIContent | null> {
    const docRef = doc(contentsRef, materialId);
    const snapshot = await getDoc(docRef);
    return snapshot.exists() ? (snapshot.data() as AIContent) : null;
}

export async function getMaterialFlashcards(materialId: string): Promise<Flashcard[]> {
    const q = query(flashcardsRef, where('materialId', '==', materialId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as Flashcard);
}

/** SRS / REVIEWS FUNCTIONS */

export async function getDueFlashcards(userId: string): Promise<Flashcard[]> {
    const now = Timestamp.now();

    const q = query(
        flashcardsRef,
        where('userId', '==', userId),
        where('srs.dueDate', '<=', now),
        limit(50) // Limit per session
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as Flashcard);
}

export async function getAllFlashcards(userId: string): Promise<Flashcard[]> {
    const q = query(flashcardsRef, where('userId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as Flashcard);
}

export async function reviewFlashcard(card: Flashcard, rating: number): Promise<void> {
    const { srs: newSrsParams, nextIntervalDays } = calculateNextReview({
        easeFactor: card.srs.easeFactor,
        intervalDays: card.srs.intervalDays,
        repetitions: card.srs.repetitions
    }, rating);

    const now = new Date();
    // Adiciona os dias de intervalo na data atual
    now.setDate(now.getDate() + nextIntervalDays);
    const nextDueDate = Timestamp.fromDate(now);

    const cardRef = doc(flashcardsRef, card.id);

    // 1. Atualiza o card
    await updateDoc(cardRef, {
        'srs.easeFactor': newSrsParams.easeFactor,
        'srs.intervalDays': newSrsParams.intervalDays,
        'srs.repetitions': newSrsParams.repetitions,
        'srs.dueDate': nextDueDate,
        updatedAt: serverTimestamp()
    });

    // 2. Registra log da revisão
    await addDoc(reviewsRef, {
        userId: card.userId,
        cardId: card.id,
        rating,
        reviewedAt: serverTimestamp(),
        nextDueDate,
    });
}
