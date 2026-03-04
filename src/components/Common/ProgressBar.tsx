'use client';

import { ReactNode } from 'react';

interface ProgressBarProps {
    value: number;
    max?: number;
    showLabel?: boolean;
    label?: string | ReactNode;
    animated?: boolean;
    variant?: 'primary' | 'success' | 'warning' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    striped?: boolean;
}

export function ProgressBar({
    value,
    max = 100,
    showLabel = false,
    label,
    animated = false,
    variant = 'primary',
    size = 'md',
    striped = false,
}: ProgressBarProps) {
    const percentage = Math.min((value / max) * 100, 100);

    const variantColors = {
        primary: 'bg-primary',
        success: 'bg-green-500',
        warning: 'bg-yellow-500',
        danger: 'bg-red-500',
    };

    const sizeClasses = {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-3',
    };

    return (
        <div>
            {label && showLabel && (
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-gray-700">{label}</span>
                    <span className="text-sm font-semibold text-gray-700">
                        {Math.round(percentage)}%
                    </span>
                </div>
            )}

            <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${sizeClasses[size]}`}>
                <div
                    className={`${variantColors[variant]} ${sizeClasses[size]} rounded-full transition-all duration-500 ${animated ? 'animate-pulse' : ''
                        } ${striped ? 'bg-gradient-to-r from-transparent to-white' : ''}`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>

            {label && !showLabel && (
                <p className="text-xs text-gray-600 mt-1">{label}</p>
            )}
        </div>
    );
}