
import { Timestamp } from 'firebase/firestore';

export interface User {
    uid: string;
    email: string;
    name?: string;
    photoURL?: string;
    createdAt: Timestamp;
}

export type MaterialType = 'pdf' | 'text';
export type MaterialStatus = 'uploaded' | 'processing' | 'ready' | 'error';

export interface Material {
    id: string;
    userId: string;
    title: string;
    type: MaterialType;
    status: MaterialStatus;
    storagePath?: string;
    originalText?: string;
    extractedText?: string;
    textHash?: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    errorMessage?: string;
}

export interface AIContent {
    id: string;
    materialId: string;
    summary: string;
    quiz: QuizItem[];
    flashcards: FlashcardData[];
    model: string;
    tokensEstimated: number;
    createdAt: Timestamp;
}

export interface QuizItem {
    question: string;
    choices?: string[];
    answer: string | number;
    explanation: string;
}

export interface FlashcardData {
    front: string;
    back: string;
    tags?: string[];
}

export interface Flashcard extends FlashcardData {
    id: string;
    userId: string;
    materialId: string;
    srs: SRSData;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

export interface SRSData {
    easeFactor: number;
    intervalDays: number;
    repetitions: number;
    dueDate: Timestamp;
}

export interface Review {
    id: string;
    userId: string;
    cardId: string;
    rating: number;
    reviewedAt: Timestamp;
    nextDueDate: Timestamp;
}
