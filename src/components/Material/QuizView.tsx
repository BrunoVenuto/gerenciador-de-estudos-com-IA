'use client';

import { useState } from 'react';
import { QuizItem } from '@/lib/firebase/types';
import { Button } from '@/components/Common/Button';
import { CheckCircle, XCircle } from 'lucide-react';

interface QuizViewProps {
    quiz: QuizItem[];
}

export function QuizView({ quiz }: QuizViewProps) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [completed, setCompleted] = useState(false);

    const question = quiz[currentQuestion];
    const isCorrect = selectedAnswer === (question.answer as number);

    const handleSubmit = () => {
        if (selectedAnswer === null) return;

        setSubmitted(true);
        if (isCorrect) {
            setScore(score + 1);
        }
    };

    const handleNext = () => {
        if (currentQuestion < quiz.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer(null);
            setSubmitted(false);
        } else {
            setCompleted(true);
        }
    };

    if (completed) {
        const percentage = Math.round((score / quiz.length) * 100);
        return (
            <div className="text-center py-12">
                <h2 className="text-3xl font-bold mb-4">Quiz Completo! 🎉</h2>
                <p className="text-5xl font-bold text-primary mb-4">{percentage}%</p>
                <p className="text-gray-600 mb-6">
                    Você acertou {score} de {quiz.length} questões
                </p>
                <Button onClick={() => {
                    setCurrentQuestion(0);
                    setSelectedAnswer(null);
                    setSubmitted(false);
                    setScore(0);
                    setCompleted(false);
                }}>
                    Fazer Novamente
                </Button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl">
            <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Questão {currentQuestion + 1} de {quiz.length}</span>
                    <span>{Math.round(((currentQuestion + 1) / quiz.length) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${((currentQuestion + 1) / quiz.length) * 100}%` }}
                    ></div>
                </div>
            </div>

            <h3 className="text-xl font-semibold mb-6">{question.question}</h3>

            <div className="space-y-3 mb-6">
                {question.choices?.map((choice, index) => (
                    <button
                        key={index}
                        onClick={() => !submitted && setSelectedAnswer(index)}
                        disabled={submitted}
                        className={`w-full text-left p-4 rounded-lg border-2 transition ${selectedAnswer === index
                                ? submitted
                                    ? isCorrect
                                        ? 'border-green-500 bg-green-50'
                                        : 'border-red-500 bg-red-50'
                                    : 'border-primary bg-blue-50'
                                : submitted && index === (question.answer as number)
                                    ? 'border-green-500 bg-green-50'
                                    : 'border-gray-200 hover:border-gray-300'
                            }`}
                    >
                        <div className="flex items-center justify-between">
                            <span>{choice}</span>
                            {submitted && index === (question.answer as number) && (
                                <CheckCircle className="text-green-500" size={20} />
                            )}
                            {submitted && selectedAnswer === index && !isCorrect && (
                                <XCircle className="text-red-500" size={20} />
                            )}
                        </div>
                    </button>
                ))}
            </div>

            {submitted && (
                <div className={`p-4 rounded-lg mb-6 ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                    <p className="font-semibold mb-2">
                        {isCorrect ? '✓ Correto!' : '✗ Incorreto'}
                    </p>
                    <p>{question.explanation}</p>
                </div>
            )}

            <div className="flex gap-4">
                {!submitted ? (
                    <Button
                        onClick={handleSubmit}
                        disabled={selectedAnswer === null}
                        className="flex-1"
                    >
                        Confirmar
                    </Button>
                ) : (
                    <Button
                        onClick={handleNext}
                        className="flex-1"
                    >
                        {currentQuestion < quiz.length - 1 ? 'Próxima' : 'Finalizar'}
                    </Button>
                )}
            </div>
        </div>
    );
}