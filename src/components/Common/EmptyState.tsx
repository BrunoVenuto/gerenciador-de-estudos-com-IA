'use client';

import { ReactNode } from 'react';
import { Button } from './Button';

interface EmptyStateProps {
    icon?: string | ReactNode;
    title: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    secondaryAction?: {
        label: string;
        onClick: () => void;
    };
}

export function EmptyState({
    icon = '📭',
    title,
    description,
    action,
    secondaryAction,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-6 bg-white rounded-lg shadow text-center">
            <div className="text-6xl mb-4">{icon}</div>

            <h2 className="text-2xl font-bold mb-2 text-gray-800">{title}</h2>

            {description && (
                <p className="text-gray-600 mb-6 max-w-md">{description}</p>
            )}

            {(action || secondaryAction) && (
                <div className="flex gap-4 flex-wrap justify-center">
                    {action && (
                        <Button onClick={action.onClick} variant="primary">
                            {action.label}
                        </Button>
                    )}
                    {secondaryAction && (
                        <Button onClick={secondaryAction.onClick} variant="outline">
                            {secondaryAction.label}
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
}