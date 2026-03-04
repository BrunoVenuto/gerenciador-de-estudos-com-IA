'use client';

import { ReactNode } from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';

type AlertType = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
    type: AlertType;
    title: string;
    message?: string;
    children?: ReactNode;
    isDismissible?: boolean;
    icon?: ReactNode;
    className?: string;
}

export function Alert({
    type,
    title,
    message,
    children,
    isDismissible = true,
    icon,
    className = '',
}: AlertProps) {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    const styles = {
        success: {
            bg: 'bg-green-50',
            border: 'border-green-200',
            text: 'text-green-800',
            icon: 'text-green-600',
            defaultIcon: <CheckCircle size={20} />,
        },
        error: {
            bg: 'bg-red-50',
            border: 'border-red-200',
            text: 'text-red-800',
            icon: 'text-red-600',
            defaultIcon: <AlertCircle size={20} />,
        },
        warning: {
            bg: 'bg-yellow-50',
            border: 'border-yellow-200',
            text: 'text-yellow-800',
            icon: 'text-yellow-600',
            defaultIcon: <AlertTriangle size={20} />,
        },
        info: {
            bg: 'bg-blue-50',
            border: 'border-blue-200',
            text: 'text-blue-800',
            icon: 'text-blue-600',
            defaultIcon: <Info size={20} />,
        },
    };

    const style = styles[type];

    return (
        <div
            className={`${style.bg} border-l-4 ${style.border} p-4 rounded-lg mb-4 ${className}`}
        >
            <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 ${style.icon} mt-0.5`}>
                    {icon || style.defaultIcon}
                </div>

                <div className="flex-1">
                    <h3 className={`font-semibold mb-1 ${style.text}`}>{title}</h3>
                    {message && (
                        <p className={`text-sm ${style.text} opacity-90`}>{message}</p>
                    )}
                    {children && <div className={`text-sm ${style.text} mt-2`}>{children}</div>}
                </div>

                {isDismissible && (
                    <button
                        onClick={() => setIsVisible(false)}
                        className={`flex-shrink-0 ${style.text} opacity-70 hover:opacity-100 transition`}
                        aria-label="Fechar alerta"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>
        </div>
    );
}