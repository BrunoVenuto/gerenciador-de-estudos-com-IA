'use client';

import { Toast as ToastType } from '@/hooks/useToast';
import { X } from 'lucide-react';

interface ToastProps {
    toast: ToastType;
    onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
    const bgColor = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500',
    }[toast.type];

    return (
        <div className={`${bgColor} text-white px-4 py-3 rounded shadow-lg flex items-center justify-between`}>
            <span>{toast.message}</span>
            <button onClick={onClose} className="ml-4">
                <X size={18} />
            </button>
        </div>
    );
}