'use client';

import { InputHTMLAttributes, ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: ReactNode;
    helpText?: string;
    isLoading?: boolean;
    actionButton?: {
        label: string;
        onClick: () => void;
    };
}

export function Input({
    label,
    error,
    icon,
    helpText,
    isLoading = false,
    type = 'text',
    actionButton,
    className = '',
    ...props
}: InputProps) {
    const [showPassword, setShowPassword] = useState(false);

    const inputType = type === 'password' && showPassword ? 'text' : type;

    return (
        <div className="w-full mb-4">
            {label && (
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                    {label}
                    {props.required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <div className="relative">
                {icon && (
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        {icon}
                    </div>
                )}

                <input
                    type={inputType}
                    disabled={isLoading || props.disabled}
                    className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition ${icon ? 'pl-10' : ''
                        } ${actionButton ? 'pr-20' : type === 'password' ? 'pr-10' : ''
                        } ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'} ${isLoading || props.disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : 'bg-white'
                        } ${className}`}
                    {...props}
                />

                {type === 'password' && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                )}

                {actionButton && type !== 'password' && (
                    <button
                        type="button"
                        onClick={actionButton.onClick}
                        disabled={isLoading || props.disabled}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-primary text-white rounded text-sm font-semibold hover:bg-blue-600 disabled:opacity-50"
                    >
                        {actionButton.label}
                    </button>
                )}
            </div>

            {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
            {helpText && !error && (
                <p className="text-gray-500 text-sm mt-1">{helpText}</p>
            )}
        </div>
    );
}