'use client';

import { Material } from '@/lib/firebase/types';
import Link from 'next/link';
import { FileText, FileJson } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface MaterialCardProps {
    material: Material;
}

export function MaterialCard({ material }: MaterialCardProps) {
    const statusColors = {
        uploaded: 'bg-yellow-100 text-yellow-800',
        processing: 'bg-blue-100 text-blue-800',
        ready: 'bg-green-100 text-green-800',
        error: 'bg-red-100 text-red-800',
    };

    const statusLabels = {
        uploaded: 'Carregado',
        processing: 'Processando...',
        ready: 'Pronto',
        error: 'Erro',
    };

    return (
        <Link href={`/materials/${material.id}`}>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        {material.type === 'pdf' ? (
                            <FileText className="text-red-500" size={24} />
                        ) : (
                            <FileJson className="text-blue-500" size={24} />
                        )}
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColors[material.status]}`}>
                        {statusLabels[material.status]}
                    </span>
                </div>

                <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                    {material.title}
                </h3>

                <p className="text-sm text-gray-500 mb-4">
                    {material.type === 'pdf' ? 'PDF' : 'Texto'} • {formatDate(material.createdAt.toDate())}
                </p>

                {material.errorMessage && (
                    <p className="text-sm text-red-600">{material.errorMessage}</p>
                )}
            </div>
        </Link>
    );
}