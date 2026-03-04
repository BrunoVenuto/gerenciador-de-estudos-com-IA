'use client';

import { AppLayout } from '@/components/Layout/AppLayout';
import { MaterialCard } from '@/components/Material/MaterialCard';
import { Button } from '@/components/Common/Button';
import { Plus } from 'lucide-react';
import { EmptyState } from '@/components/Common/EmptyState';
import { useState, useEffect } from 'react';
import { Modal } from '@/components/Common/Modal';
import { MaterialForm } from '@/components/Material/MaterialForm';
import { useToast } from '@/hooks/useToast';
import { useAuth } from '@/hooks/useAuth';
import { createMaterial, getUserMaterials, saveAIContent, updateMaterialStatus } from '@/lib/firebase/db';
import { Material } from '@/lib/firebase/types';

export default function MaterialsPage() {
    const { user } = useAuth();
    const [materials, setMaterials] = useState<Material[]>([]);
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const { success, error } = useToast();

    useEffect(() => {
        if (user) {
            loadMaterials();
        }
    }, [user]);

    const loadMaterials = async () => {
        try {
            setInitialLoading(true);
            const data = await getUserMaterials(user!.uid);
            setMaterials(data);
        } catch (err) {
            console.error(err);
            error('Erro ao carregar materiais.');
        } finally {
            setInitialLoading(false);
        }
    };

    const handleUpload = async (data: { title: string; type: 'pdf' | 'text'; file?: File; text?: string }) => {
        if (!user) return;
        setLoading(true);
        try {
            let originalText = data.text;

            // TODO: Se for PDF, usar PDF.js no client ou upload pro Cloud Storage antes
            if (data.type === 'pdf') {
                // Mock text extraction for MVP since we don't have a PDF parser set up yet
                originalText = "Texto simulado extraído do PDF: " + data.title;
            }

            // 1. Create Material in DB
            const materialId = await createMaterial({
                userId: user.uid,
                title: data.title,
                type: data.type,
                status: 'processing',
                originalText: originalText,
            });

            setIsUploadModalOpen(false);
            success('Material enviado! A IA está processando...');

            // Optimistic UI update
            await loadMaterials();

            // 2. Call our Next.js Process API
            fetch('/api/materials/process', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    materialId,
                    userId: user.uid,
                    text: originalText
                })
            }).then(async (res) => {
                const result = await res.json();
                if (result.success) {
                    await saveAIContent(materialId, result.aiContent, result.flashcards, user.uid);
                    await updateMaterialStatus(materialId, 'ready');
                    success(`Material "${data.title}" processado com sucesso!`);
                } else {
                    await updateMaterialStatus(materialId, 'error', result.error || 'Falha na API');
                    error(`Erro: ${result.error}`);
                }
                loadMaterials();
            }).catch(async (err) => {
                console.error(err);
                await updateMaterialStatus(materialId, 'error', err.message);
                loadMaterials();
                error('Erro de conexão ao processar material');
            });

        } catch (err: any) {
            error(err.message || 'Erro ao enviar material');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AppLayout>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Seus Materiais
                    </h1>
                    <p className="text-gray-600">
                        Gerencie seus PDFs e textos de estudo.
                    </p>
                </div>
                <Button
                    onClick={() => setIsUploadModalOpen(true)}
                    className="flex items-center gap-2"
                >
                    <Plus size={20} />
                    Novo Material
                </Button>
            </div>

            {initialLoading ? (
                <div className="text-center py-12">Carregando seus materiais...</div>
            ) : materials.length === 0 ? (
                <div className="mt-12">
                    <EmptyState
                        icon="📚"
                        title="Nenhum material encontrado"
                        description="Você ainda não adicionou nenhum material de estudo. Clique no botão acima para começar."
                        action={{
                            label: 'Adicionar Primeiro Material',
                            onClick: () => setIsUploadModalOpen(true)
                        }}
                    />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {materials.map((material) => (
                        <MaterialCard key={material.id} material={material} />
                    ))}
                </div>
            )}

            <Modal
                isOpen={isUploadModalOpen}
                onClose={() => !loading && setIsUploadModalOpen(false)}
                title="Adicionar Novo Material"
                size="lg"
            >
                <MaterialForm onSubmit={handleUpload} isLoading={loading} />
            </Modal>
        </AppLayout>
    );
}
