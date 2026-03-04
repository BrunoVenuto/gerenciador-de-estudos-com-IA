'use client';

import { ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
    isOpen: boolean;
    title: string;
    description?: string;
    children: ReactNode;
    onClose: () => void;
    actions?: {
        label: string;
        onClick: () => void;
        variant?: 'primary' | 'secondary' | 'danger' | 'outline';
        isLoading?: boolean;
    }[];
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Modal({
    isOpen,
    title,
    description,
    children,
    onClose,
    actions,
    size = 'md',
}: ModalProps) {
    if (!isOpen) return null;

    const sizeClasses = {
        sm: 'w-full max-w-sm',
        md: 'w-full max-w-md',
        lg: 'w-full max-w-lg',
        xl: 'w-full max-w-xl',
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className={`${sizeClasses[size]} bg-white rounded-lg shadow-2xl`}>
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
                        {description && (
                            <p className="text-sm text-gray-600 mt-1">{description}</p>
                        )}
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition"
                        aria-label="Fechar"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">{children}</div>

                {/* Footer */}
                {actions && actions.length > 0 && (
                    <div className="flex gap-3 p-6 border-t justify-end">
                        <Button onClick={onClose} variant="outline">
                            Cancelar
                        </Button>
                        {actions.map((action, idx) => (
                            <Button
                                key={idx}
                                onClick={action.onClick}
                                variant={action.variant || 'primary'}
                                isLoading={action.isLoading}
                            >
                                {action.label}
                            </Button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}