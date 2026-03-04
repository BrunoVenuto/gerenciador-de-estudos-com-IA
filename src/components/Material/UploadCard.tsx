'use client';

import { useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import { Button } from '@/components/Common/Button';
import { useToast } from '@/hooks/useToast';

interface UploadCardProps {
    onUpload: (title: string, type: 'pdf' | 'text', fileOrText: File | string) => Promise<string | null>;
}

export function UploadCard({ onUpload }: UploadCardProps) {
    const [title, setTitle] = useState('');
    const [type, setType] = useState<'pdf' | 'text'>('pdf');
    const [file, setFile] = useState<File | null>(null);
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const { success, error } = useToast();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile && selectedFile.type === 'application/pdf') {
            setFile(selectedFile);
        } else {
            error('Por favor, selecione um arquivo PDF válido');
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

        setLoading(true);
        try {
            const materialId = await onUpload(
                title,
                type,
                type === 'pdf' ? file! : text
            );

            if (materialId) {
                setTitle('');
                setFile(null);
                setText('');
                success('Material enviado com sucesso!');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Novo Material de Estudo</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title Input */}
                <div>
                    <label className="block text-sm font-semibold mb-2">
                        Título do Material
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex: Capítulo 5 - Termodinâmica"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>

                {/* Type Selection */}
                <div>
                    <label className="block text-sm font-semibold mb-2">Tipo</label>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                value="pdf"
                                checked={type === 'pdf'}
                                onChange={(e) => setType(e.target.value as 'pdf')}
                            />
                            <FileText size={20} className="text-red-500" />
                            PDF
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                value="text"
                                checked={type === 'text'}
                                onChange={(e) => setType(e.target.value as 'text')}
                            />
                            <FileText size={20} className="text-blue-500" />
                            Texto
                        </label>
                    </div>
                </div>

                {/* Conditional Input */}
                {type === 'pdf' ? (
                    <div>
                        <label className="block text-sm font-semibold mb-2">
                            Arquivo PDF
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:bg-gray-50 transition">
                            <Upload size={32} className="mx-auto mb-2 text-gray-400" />
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handleFileChange}
                                className="hidden"
                                id="pdf-input"
                            />
                            <label htmlFor="pdf-input" className="cursor-pointer">
                                <p className="text-gray-600">
                                    {file ? `✓ ${file.name}` : 'Clique para selecionar ou arraste um PDF'}
                                </p>
                            </label>
                        </div>
                    </div>
                ) : (
                    <div>
                        <label className="block text-sm font-semibold mb-2">Texto</label>
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Cole ou digite seu texto aqui..."
                            rows={8}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
                        />
                        <p className="text-xs text-gray-500 mt-2">
                            {text.length} caracteres
                        </p>
                    </div>
                )}

                <Button
                    type="submit"
                    isLoading={loading}
                    className="w-full"
                >
                    Enviar Material
                </Button>
            </form>
        </div>
    );
}