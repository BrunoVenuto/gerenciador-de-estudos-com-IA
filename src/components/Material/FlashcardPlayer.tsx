'use client';

import { useState } from 'react';
import { Flashcard } from '@/lib/firebase/types';
import { Button } from '@/components/Common/Button';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

interface FlashcardPlayerProps {
    flashcards: Flashcard[];
    onReview?: (cardId: string, rating: number) => void;
}

export function FlashcardPlayer({ flashcards, onReview }: FlashcardPlayerProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [ratings, setRatings] = useState<{ [key: string]: number }>({});
    const [completed, setCompleted] = useState(false);

    const card = flashcards[currentIndex];
    const hasRated = card && ratings[card.id] !== undefined;
    const ratedCount = Object.keys(ratings).length;

    const handleRating = (rating: number) => {
        if (!card) return;
        setRatings((prev) => ({ ...prev, [card.id]: rating }));
        if (onReview) {
            onReview(card.id, rating);
        }

        // Avançar para o próximo após um pequeno delay
        setTimeout(() => {
            if (currentIndex < flashcards.length - 1) {
                setCurrentIndex(currentIndex + 1);
                setIsFlipped(false);
            } else {
                setCompleted(true);
            }
        }, 500);
    };

    const handleNext = () => {
        if (currentIndex < flashcards.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setIsFlipped(false);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setIsFlipped(false);
        }
    };

    const handleReset = () => {
        setCurrentIndex(0);
        setIsFlipped(false);
        setRatings({});
        setCompleted(false);
    };

    if (flashcards.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-lg shadow">
                <p className="text-gray-500 mb-4 text-lg">📭 Nenhum flashcard disponível</p>
                <p className="text-gray-400">Comece a estudar para gerar flashcards</p>
            </div>
        );
    }

    // Tela de conclusão
    if (completed) {
        const reviewedCount = Object.values(ratings).filter(r => r >= 3).length;
        const percentage = Math.round((ratedCount / flashcards.length) * 100);

        return (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <h2 className="text-4xl font-bold mb-4">🎉 Revisão Completa!</h2>
                <p className="text-6xl font-bold text-primary mb-4">{percentage}%</p>
                <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left">
                    <p className="text-lg mb-2">📊 Estatísticas:</p>
                    <ul className="space-y-2 text-gray-600">
                        <li>✓ Total revisado: {ratedCount} / {flashcards.length} cartões</li>
                        <li>✓ Bem compreendido: {reviewedCount} cartões</li>
                        <li>✓ Taxa de acerto: {Math.round((reviewedCount / ratedCount) * 100)}%</li>
                    </ul>
                </div>
                <div className="flex gap-4 justify-center">
                    <Button onClick={handleReset} variant="primary">
                        <RotateCcw className="mr-2" size={16} />
                        Fazer Novamente
                    </Button>
                    <Button variant="outline">
                        Voltar aos Materiais
                    </Button>
                </div>
            </div>
        );
    }

    // Tela principal de estudo
    return (
        <div className="max-w-3xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-600 mb-3">
                    <span className="font-semibold">Cartão {currentIndex + 1} de {flashcards.length}</span>
                    <span className="font-semibold">
                        Revisados: {ratedCount} / {flashcards.length}
                    </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                        className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-300"
                        style={{ width: `${((currentIndex + 1) / flashcards.length) * 100}%` }}
                    ></div>
                </div>
            </div>

            {/* Flashcard Container */}
            <div className="mb-8">
                <div
                    onClick={() => !hasRated && setIsFlipped(!isFlipped)}
                    className={`h-96 bg-gradient-to-br from-primary via-secondary to-purple-600 rounded-2xl shadow-2xl cursor-pointer flex items-center justify-center transition-transform transform hover:scale-105 ${isFlipped ? 'scale-100' : ''
                        }`}
                >
                    <div className="text-center text-white px-12">
                        <p className="text-sm opacity-75 mb-4 font-semibold uppercase tracking-wider">
                            {isFlipped ? '💡 Resposta' : '❓ Pergunta'}
                        </p>
                        <p className="text-3xl font-bold leading-relaxed mb-6">
                            {isFlipped ? card.back : card.front}
                        </p>
                        {card.tags && card.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 justify-center mb-6">
                                {card.tags.map((tag, idx) => (
                                    <span
                                        key={idx}
                                        className="text-xs bg-white/20 px-3 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                        {!hasRated && (
                            <p className="text-xs opacity-50 mt-6 italic">
                                Clique para virar • {isFlipped ? 'Veja a resposta' : 'Tente responder'}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Rating Section */}
            {isFlipped && !hasRated && (
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                    <p className="text-center font-semibold mb-6 text-gray-700">
                        Como foi sua resposta?
                    </p>
                    <div className="grid grid-cols-5 gap-3">
                        <button
                            onClick={() => handleRating(0)}
                            className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-red-300 text-red-600 hover:bg-red-50 transition"
                            title="Muito difícil"
                        >
                            <span className="text-2xl">😔</span>
                            <span className="text-xs font-semibold">Péssimo</span>
                        </button>
                        <button
                            onClick={() => handleRating(1)}
                            className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-orange-300 text-orange-600 hover:bg-orange-50 transition"
                            title="Difícil"
                        >
                            <span className="text-2xl">😕</span>
                            <span className="text-xs font-semibold">Ruim</span>
                        </button>
                        <button
                            onClick={() => handleRating(2)}
                            className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-yellow-300 text-yellow-600 hover:bg-yellow-50 transition"
                            title="Mais ou menos"
                        >
                            <span className="text-2xl">😐</span>
                            <span className="text-xs font-semibold">Médio</span>
                        </button>
                        <button
                            onClick={() => handleRating(3)}
                            className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-blue-300 text-blue-600 hover:bg-blue-50 transition"
                            title="Bom"
                        >
                            <span className="text-2xl">🙂</span>
                            <span className="text-xs font-semibold">Bom</span>
                        </button>
                        <button
                            onClick={() => handleRating(4)}
                            className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-green-300 text-green-600 hover:bg-green-50 transition"
                            title="Muito bom"
                        >
                            <span className="text-2xl">😄</span>
                            <span className="text-xs font-semibold">Ótimo</span>
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-4 text-center">
                        Sua resposta ajuda o sistema a agendar melhor a próxima revisão
                    </p>
                </div>
            )}

            {/* Navigation */}
            <div className="flex gap-4 items-center justify-between">
                <Button
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    variant="outline"
                    className="flex items-center gap-2"
                >
                    <ChevronLeft size={18} />
                    Anterior
                </Button>

                <div className="text-center">
                    <p className="text-sm text-gray-600">
                        {card.srs.repetitions === 0
                            ? '🆕 Novo'
                            : `📚 Repetição ${card.srs.repetitions}`}
                    </p>
                </div>

                <Button
                    onClick={handleNext}
                    disabled={currentIndex === flashcards.length - 1 || hasRated}
                    variant="outline"
                    className="flex items-center gap-2"
                >
                    Próximo
                    <ChevronRight size={18} />
                </Button>
            </div>

            {/* Info Footer */}
            <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-sm text-blue-900">
                    💡 <strong>Dica:</strong> Quanto mais honesto você for nas suas respostas, melhor o algoritmo poderá agendar suas revisões!
                </p>
            </div>
        </div>
    );
}