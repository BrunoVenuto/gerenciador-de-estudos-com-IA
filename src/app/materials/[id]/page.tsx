'use client';

import { use, useEffect, useState } from 'react';
import { AppLayout } from '@/components/Layout/AppLayout';
import { Tabs } from '@/components/Material/Tabs';
import { SummaryView } from '@/components/Material/SumaryView';
import { QuizView } from '@/components/Material/QuizView';
import { FlashcardPlayer } from '@/components/Material/FlashcardPlayer';
import { Button } from '@/components/Common/Button';
import { ArrowLeft, BookOpen, BrainCircuit, PlaySquare } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { getMaterial, getAIContent, getMaterialFlashcards, reviewFlashcard } from '@/lib/firebase/db';
import { Material, AIContent, Flashcard } from '@/lib/firebase/types';
import { EmptyState } from '@/components/Common/EmptyState';
import { Loading } from '@/components/Common/Loading';

export default function MaterialPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();
    const [material, setMaterial] = useState<Material | null>(null);
    const [aiContent, setAiContent] = useState<AIContent | null>(null);
    const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authLoading) {
            if (user && id) {
                loadData();
            } else {
                setLoading(false);
            }
        }
    }, [user, id, authLoading]);

    const loadData = async () => {
        try {
            setLoading(true);
            const mat = await getMaterial(id);
            if (mat && mat.userId === user?.uid) {
                setMaterial(mat);
                if (mat.status === 'ready') {
                    const content = await getAIContent(mat.id);
                    const cards = await getMaterialFlashcards(mat.id);
                    setAiContent(content);
                    setFlashcards(cards);
                }
            } else {
                setMaterial(null);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleFlashcardReview = async (cardId: string, rating: number) => {
        const card = flashcards.find(c => c.id === cardId);
        if (card) {
            await reviewFlashcard(card, rating);
        }
    };

    if (loading || authLoading) {
        return <AppLayout><Loading /></AppLayout>;
    }

    if (!material) {
        return (
            <AppLayout>
                <div className="mb-6">
                    <Button variant="outline" size="sm" onClick={() => router.push('/materials')} className="mb-4 flex items-center gap-2">
                        <ArrowLeft size={16} /> Voltar aos Materiais
                    </Button>
                </div>
                <EmptyState title="Material não encontrado" description="O material solicitado não existe ou você não tem permissão." icon="🚫" />
            </AppLayout>
        );
    }

    const tabItems = [
        {
            id: 'summary',
            label: 'Resumo',
            icon: <BookOpen size={18} />,
            content: aiContent ? <SummaryView content={aiContent} /> : <div className="p-8 text-center text-gray-500">Resumo não disponível para este status.</div>
        },
        {
            id: 'flashcards',
            label: 'Flashcards',
            icon: <PlaySquare size={18} />,
            content: (
                <div className="py-4">
                    {flashcards.length > 0 ? (
                        <FlashcardPlayer
                            flashcards={flashcards}
                            onReview={handleFlashcardReview}
                        />
                    ) : (
                        <div className="p-8 text-center text-gray-500">Nenhum flashcard gerado ainda.</div>
                    )}
                </div>
            )
        },
        {
            id: 'quiz',
            label: 'Quiz',
            icon: <BrainCircuit size={18} />,
            content: (
                <div className="py-4 flex justify-center">
                    {aiContent?.quiz && aiContent.quiz.length > 0 ? (
                        <QuizView quiz={aiContent.quiz} />
                    ) : (
                        <div className="p-8 text-center text-gray-500">Nenhum quiz gerado ainda.</div>
                    )}
                </div>
            )
        }
    ];

    return (
        <AppLayout>
            <div className="mb-6">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => router.push('/materials')}
                    className="mb-4 flex items-center gap-2"
                >
                    <ArrowLeft size={16} /> Voltar aos Materiais
                </Button>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <h1 className="text-3xl font-bold text-gray-900">
                                {material.title}
                            </h1>
                            <span className={`text-xs px-3 py-1 rounded-full font-semibold ${material.status === 'ready' ? 'bg-green-100 text-green-800' :
                                material.status === 'error' ? 'bg-red-100 text-red-800' :
                                    'bg-blue-100 text-blue-800 animate-pulse'
                                }`}>
                                {material.status === 'ready' ? 'Pronto para estudo' :
                                    material.status === 'error' ? 'Erro no processamento' :
                                        'Processando com IA...'}
                            </span>
                        </div>
                        <p className="text-gray-600">
                            {material.status === 'ready' ? 'Material gerado por IA a partir do seu conteúdo original.' :
                                material.status === 'error' ? material.errorMessage || 'Falha na IA' :
                                    'Pode levar alguns segundos. Dê um refresh na página para checar.'}
                        </p>
                    </div>
                </div>
            </div>

            {material.status === 'ready' ? (
                <Tabs items={tabItems} defaultTab="summary" />
            ) : (
                <div className="bg-white rounded-lg shadow-sm p-12 text-center border-2 border-dashed border-gray-200">
                    <span className="text-4xl mb-4 block">
                        {material.status === 'error' ? '❌' : '⏳'}
                    </span>
                    <h3 className="text-xl font-bold mb-2">
                        {material.status === 'error' ? 'Ocorreu um erro' : 'Gerando conteúdo...'}
                    </h3>
                    <p className="text-gray-500 max-w-md mx-auto">
                        {material.status === 'error'
                            ? 'Infelizmente não foi possível processar este material. Tente enviá-log novamente.'
                            : 'Nossa Inteligência Artificial está lendo seu material e criando flashcards, quizzes e um resumo estruturado. Volte em instantes.'}
                    </p>

                    {material.status === 'processing' && (
                        <Button onClick={loadData} className="mt-6" variant="outline">
                            Atualizar Status
                        </Button>
                    )}
                </div>
            )}
        </AppLayout>
    );
}
