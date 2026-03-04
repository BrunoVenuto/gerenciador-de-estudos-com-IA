'use client';

import { ReactNode } from 'react';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
    variant?: BadgeVariant;
    size?: BadgeSize;
    children: ReactNode;
    icon?: ReactNode;
    className?: string;
    onClick?: () => void;
    dismissible?: boolean;
    onDismiss?: () => void;
}

export function Badge({
    variant = 'primary',
    size = 'md',
    children,
    icon,
    className = '',
    onClick,
    dismissible = false,
    onDismiss,
}: BadgeProps) {
    const variantStyles = {
        primary: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
        secondary: 'bg-purple-100 text-purple-800 hover:bg-purple-200',
        success: 'bg-green-100 text-green-800 hover:bg-green-200',
        danger: 'bg-red-100 text-red-800 hover:bg-red-200',
        warning: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200',
        info: 'bg-cyan-100 text-cyan-800 hover:bg-cyan-200',
    };

    const sizeStyles = {
        sm: 'px-2 py-1 text-xs',
        md: 'px-3 py-1.5 text-sm',
        lg: 'px-4 py-2 text-base',
    };

    return (
        <div
            className={`inline-flex items-center gap-2 rounded-full font-semibold transition ${variantStyles[variant]
                } ${sizeStyles[size]} ${onClick ? 'cursor-pointer' : ''} ${className}`}
            onClick={onClick}
        >
            {icon && <span>{icon}</span>}
            <span>{children}</span>
            {dismissible && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDismiss?.();
                    }}
                    className="ml-1 hover:opacity-70 transition"
                    aria-label="Remover"
                >
                    ×
                </button>
            )}
        </div>
    );
}