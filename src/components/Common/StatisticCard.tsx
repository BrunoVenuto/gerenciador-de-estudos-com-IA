'use client';

import { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatisticCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    backgroundColor?: 'blue' | 'green' | 'red' | 'purple' | 'yellow';
    onClick?: () => void;
}

export function StatisticCard({
    title,
    value,
    icon,
    trend,
    trendValue,
    backgroundColor = 'blue',
    onClick,
}: StatisticCardProps) {
    const bgGradients = {
        blue: 'from-blue-50 to-blue-100',
        green: 'from-green-50 to-green-100',
        red: 'from-red-50 to-red-100',
        purple: 'from-purple-50 to-purple-100',
        yellow: 'from-yellow-50 to-yellow-100',
    };

    const textColors = {
        blue: 'text-blue-900',
        green: 'text-green-900',
        red: 'text-red-900',
        purple: 'text-purple-900',
        yellow: 'text-yellow-900',
    };

    const labelColors = {
        blue: 'text-blue-700',
        green: 'text-green-700',
        red: 'text-red-700',
        purple: 'text-purple-700',
        yellow: 'text-yellow-700',
    };

    const trendColors = {
        up: 'text-green-600',
        down: 'text-red-600',
        neutral: 'text-gray-600',
    };

    return (
        <div
            onClick={onClick}
            className={`bg-gradient-to-br ${bgGradients[backgroundColor]} p-6 rounded-lg shadow hover:shadow-lg transition ${onClick ? 'cursor-pointer' : ''
                }`}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="text-3xl">{icon}</div>
                {trend && (
                    <div className={`flex items-center gap-1 ${trendColors[trend]}`}>
                        {trend === 'up' && <TrendingUp size={16} />}
                        {trend === 'down' && <TrendingDown size={16} />}
                        <span className="text-xs font-semibold">{trendValue}</span>
                    </div>
                )}
            </div>

            <p className={`text-sm font-semibold mb-2 ${labelColors[backgroundColor]}`}>
                {title}
            </p>

            <p className={`text-3xl font-bold ${textColors[backgroundColor]}`}>
                {value}
            </p>
        </div>
    );
}