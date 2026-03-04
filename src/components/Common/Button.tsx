'use client';

import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

export function Button({
    variant = 'primary',
    size = 'md',
    isLoading = false,
    children,
    ...props
}: ButtonProps) {
    const baseClasses = 'font-semibold rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

    const variantClasses = {
        primary: 'bg-primary text-white hover:bg-blue-600',
        secondary: 'bg-secondary text-white hover:bg-purple-600',
        danger: 'bg-danger text-white hover:bg-red-600',
        outline: 'border-2 border-primary text-primary hover:bg-blue-50',
    }[variant];

    const sizeClasses = {
        sm: 'px-3 py-1 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
    }[size];

    return (
        <button
            className={`${baseClasses} ${variantClasses} ${sizeClasses}`}
            disabled={isLoading}
            {...props}
        >
            {isLoading ? '⏳ Carregando...' : children}
        </button>
    );
}