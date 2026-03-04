'use client';

import { AppLayout } from '@/components/Layout/AppLayout';
import { ReviewsView } from '@/components/Material/ReviewsView';
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getDueFlashcards, getAllFlashcards, reviewFlashcard } from '@/lib/firebase/db';
import { Flashcard } from '@/lib/firebase/types';
import { Loading } from '@/components/Common/Loading';

export default function ReviewsPage() {
    const { user } = useAuth();
    const [allCards, setAllCards] = useState<Flashcard[]>([]);
    const [dueCards, setDueCards] = useState<Flashcard[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            loadCards();
        }
    }, [user]);

    const loadCards = async () => {
        try {
            setLoading(true);
            const [all, due] = await Promise.all([
                getAllFlashcards(user!.uid),
                getDueFlashcards(user!.uid)
            ]);
            setAllCards(all);

            // Randomize due cards to mix topics
            const shuffledDue = [...due].sort(() => 0.5 - Math.random());
            setDueCards(shuffledDue);
        } catch (err) {
            console.error('Failed to load flashcards:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleReview = async (cardId: string, rating: number) => {
        const card = dueCards.find(c => c.id === cardId);
        if (card) {
            await reviewFlashcard(card, rating);
            // Updating internal stats isn't strictly necessary since UI updates via internal player state,
            // but fetching again when empty would be nice if loadMore is implemented.
        }
    };

    if (loading) {
        return <AppLayout><Loading /></AppLayout>;
    }

    return (
        <AppLayout>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Sessão de Revisão
                </h1>
                <p className="text-gray-600">
                    O sistema selecionou os flashcards que você precisa revisar hoje com base no seu desempenho anterior.
                </p>
            </div>

            <ReviewsView
                allCards={allCards}
                dueCards={dueCards}
                onReview={handleReview}
                onLoadMore={loadCards}
            />
        </AppLayout>
    );
}
