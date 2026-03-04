'use client';

import { useState } from 'react';
import { FileUp, Type } from 'lucide-react';
import { Button } from '@/components/Common/Button';
import { useToast } from '@/hooks/useToast';

interface MaterialFormProps {
    onSubmit: (data: {
        title: string;
        type: 'pdf' | 'text';
        file?: File;
        text?: string;
    }) => Promise<void>;
    isLoading?: boolean;
}

export function MaterialForm({ onSubmit, isLoading = false }: MaterialFormProps) {
    const [title, setTitle] = useState('');
    const [type, setType] = useState<'pdf' | 'text'>('pdf');
    const [file, setFile] = useState<File | null>(null);
    const [text, setText] = useState('');
    const [dragActive, setDragActive] = useState(false);
    const { error } = useToast();

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const droppedFile = e.dataTransfer.files?.[0];
        if (droppedFile && type === 'pdf') {
            if (droppedFile.type === 'application/pdf') {
                setFile(droppedFile);
            } else {
                error('Apenas arquivos PDF são aceitos');
            }
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile && type === 'pdf') {
            if (selectedFile.type === 'application/pdf') {
                setFile(selectedFile);
            } else {
                error('Por favor, selecione um arquivo PDF válido');
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim()) {
            error('Título é obrigatório');
            return;
        }

        if (type === 'pdf' && !file) {
            error('Por favor, selecione um arquivo PDF');
            return;
        }

        if (type === 'text' && !text.trim()) {
            error('Por favor, digite algum texto');
            return;
        }

        try {
            await onSubmit({
                title: title.trim(),
                type,
                file: type === 'pdf' ? file || undefined : undefined,
                text: type === 'text' ? text : undefined,
            });

            setTitle('');
            setFile(null);
            setText('');
        } catch (err) {
            // Erro já tratado no parent
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title Input */}
            <div>
                <label className="block text-sm font-semibold mb-3 text-gray-700">
                    📝 Título do Material
                </label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Capítulo 5 - Termodinâmica, Aula sobre React Hooks"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary transition"
                />
                <p className="text-xs text-gray-500 mt-1">
                    Escolha um título descritivo para encontrar depois
                </p>
            </div>

            {/* Type Selection */}
            <div>
                <label className="block text-sm font-semibold mb-3 text-gray-700">
                    📄 Tipo de Conteúdo
                </label>
                <div className="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        onClick={() => setType('pdf')}
                        className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition ${type === 'pdf'
                                ? 'border-primary bg-blue-50'
                                : 'border-gray-300 bg-white hover:border-gray-400'
                            }`}
                    >
                        <FileUp size={32} className={type === 'pdf' ? 'text-primary' : 'text-gray-400'} />
                        <div className="text-center">
                            <p className="font-semibold">PDF</p>
                            <p className="text-xs text-gray-500">Upload de arquivo</p>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => setType('text')}
                        className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition ${type === 'text'
                                ? 'border-primary bg-blue-50'
                                : 'border-gray-300 bg-white hover:border-gray-400'
                            }`}
                    >
                        <Type size={32} className={type === 'text' ? 'text-primary' : 'text-gray-400'} />
                        <div className="text-center">
                            <p className="font-semibold">Texto</p>
                            <p className="text-xs text-gray-500">Cole ou digite</p>
                        </div>
                    </button>
                </div>
            </div>

            {/* Conditional Content */}
            {type === 'pdf' ? (
                <div>
                    <label className="block text-sm font-semibold mb-3 text-gray-700">
                        📂 Arquivo PDF
                    </label>
                    <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-lg p-12 text-center transition ${dragActive
                                ? 'border-primary bg-blue-50'
                                : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
                            }`}
                    >
                        <FileUp
                            size={40}
                            className={`mx-auto mb-3 ${dragActive ? 'text-primary' : 'text-gray-400'}`}
                        />
                        <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            className="hidden"
                            id="pdf-input"
                        />
                        <label htmlFor="pdf-input" className="cursor-pointer">
                            <p className="font-semibold text-gray-700 mb-1">
                                {file ? `✓ ${file.name}` : 'Clique para selecionar ou arraste um PDF'}
                            </p>
                            <p className="text-xs text-gray-500">
                                Máximo 10MB, apenas PDF
                            </p>
                        </label>
                    </div>
                </div>
            ) : (
                <div>
                    <label className="block text-sm font-semibold mb-3 text-gray-700">
                        ✏️ Texto
                    </label>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Cole ou digite seu texto aqui. Quanto mais detalhado, melhor o resultado!"
                        rows={10}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary transition font-mono text-sm resize-none"
                    />
                    <div className="flex justify-between mt-2 text-xs text-gray-500">
                        <p>{text.length} caracteres</p>
                        <p>{text.split(/\s+/).filter(w => w.length > 0).length} palavras</p>
                    </div>
                </div>
            )}

            {/* Submit Button */}
            <Button
                type="submit"
                isLoading={isLoading}
                className="w-full py-3 text-lg"
            >
                {type === 'pdf' ? '📤 Enviar PDF' : '📝 Enviar Texto'}
            </Button>

            {/* Info Box */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-sm text-blue-900">
                    <strong>ℹ️ Como funciona:</strong> Seu material será processado por IA para gerar resumo, quiz e flashcards automaticamente. Pode levar alguns segundos.
                </p>
            </div>
        </form>
    );
}