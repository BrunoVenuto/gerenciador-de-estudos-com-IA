'use client';

import { useState } from 'react';
import { Flashcard } from '@/lib/firebase/types';
import { FlashcardPlayer } from './FlashcardPlayer';
import { Button } from '@/components/Common/Button';
import { Calendar, TrendingUp } from 'lucide-react';

interface ReviewsViewProps {
    dueCards: Flashcard[];
    allCards: Flashcard[];
    onReview: (cardId: string, rating: number) => void;
    onLoadMore?: () => void;
    isLoading?: boolean;
}

export function ReviewsView({
    dueCards,
    allCards,
    onReview,
    onLoadMore,
    isLoading = false,
}: ReviewsViewProps) {
    const [showStats, setShowStats] = useState(true);

    if (dueCards.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <h2 className="text-3xl font-bold mb-4">✨ Tudo em dia!</h2>
                <p className="text-gray-600 mb-8">
                    Você não tem nenhum flashcard para revisar agora. Volte mais tarde ou adicione novos materiais.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                        <TrendingUp className="text-blue-600 mb-2" size={32} />
                        <p className="text-2xl font-bold text-blue-900">{allCards.length}</p>
                        <p className="text-sm text-blue-700">Total de Cards</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                        <Calendar className="text-green-600 mb-2" size={32} />
                        <p className="text-2xl font-bold text-green-900">0</p>
                        <p className="text-sm text-green-700">Vencidos Hoje</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
                        <div className="text-purple-600 mb-2 text-3xl">🎯</div>
                        <p className="text-2xl font-bold text-purple-900">100%</p>
                        <p className="text-sm text-purple-700">Progresso</p>
                    </div>
                </div>

                <Button>← Voltar aos Materiais</Button>
            </div>
        );
    }

    return (
        <div>
            {/* Header Stats */}
            {showStats && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg">
                        <p className="text-sm text-red-700 font-semibold mb-2">PARA REVISAR</p>
                        <p className="text-3xl font-bold text-red-900">{dueCards.length}</p>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-lg">
                        <p className="text-sm text-yellow-700 font-semibold mb-2">TOTAL</p>
                        <p className="text-3xl font-bold text-yellow-900">{allCards.length}</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                        <p className="text-sm text-blue-700 font-semibold mb-2">PROGRESSO</p>
                        <p className="text-3xl font-bold text-blue-900">
                            {Math.round(((allCards.length - dueCards.length) / allCards.length) * 100)}%
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                        <p className="text-sm text-green-700 font-semibold mb-2">ESTUDADOS</p>
                        <p className="text-3xl font-bold text-green-900">
                            {allCards.filter(c => c.srs.repetitions > 0).length}
                        </p>
                    </div>
                </div>
            )}

            {/* Main Player */}
            <div className="mb-8">
                <FlashcardPlayer
                    flashcards={dueCards}
                    onReview={onReview}
                />
            </div>

            {/* Load More */}
            {onLoadMore && (
                <div className="text-center mt-8">
                    <Button
                        onClick={onLoadMore}
                        isLoading={isLoading}
                        variant="outline"
                    >
                        Carregar Mais Revisões
                    </Button>
                </div>
            )}

            {/* Footer Info */}
            <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                <h3 className="font-bold mb-3">📖 Como funciona o Sistema de Revisão?</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                    <li>✓ <strong>Novo:</strong> Seu primeiro contato com o card</li>
                    <li>✓ <strong>1º Revisão:</strong> Após 1 dia</li>
                    <li>✓ <strong>2º Revisão:</strong> Após 3 dias</li>
                    <li>✓ <strong>Subsequentes:</strong> Intervalo multiplicado por seu fator de facilidade</li>
                    <li>✓ <strong>Honestidade:</strong> Quanto mais honesto nas respostas, mais otimizado fica seu agendamento!</li>
                </ul>
            </div>
        </div>
    );
}