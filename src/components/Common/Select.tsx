'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
    value: string | number;
    label: string;
    icon?: string;
}

interface SelectProps {
    options: SelectOption[];
    value?: string | number;
    onChange: (value: string | number) => void;
    placeholder?: string;
    disabled?: boolean;
    label?: string;
    error?: string;
}

export function Select({
    options,
    value,
    onChange,
    placeholder = 'Selecione uma opção',
    disabled = false,
    label,
    error,
}: SelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find((opt) => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={containerRef} className="w-full">
            {label && (
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                    {label}
                </label>
            )}

            <div className="relative">
                <button
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    disabled={disabled}
                    className={`w-full px-4 py-2 border-2 rounded-lg flex items-center justify-between transition ${error
                            ? 'border-red-500'
                            : isOpen
                                ? 'border-primary'
                                : 'border-gray-300'
                        } ${disabled ? 'bg-gray-100 cursor-not-allowed opacity-50' : 'bg-white'}`}
                >
                    <span className={selectedOption ? 'text-gray-900' : 'text-gray-500'}>
                        {selectedOption?.icon && <span className="mr-2">{selectedOption.icon}</span>}
                        {selectedOption?.label || placeholder}
                    </span>
                    <ChevronDown
                        size={20}
                        className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                </button>

                {isOpen && !disabled && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-300 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
                        {options.length === 0 ? (
                            <div className="p-4 text-center text-gray-500">
                                Nenhuma opção disponível
                            </div>
                        ) : (
                            options.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => {
                                        onChange(option.value);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-3 hover:bg-blue-50 transition ${value === option.value ? 'bg-blue-100 text-primary font-semibold' : ''
                                        }`}
                                >
                                    {option.icon && <span className="mr-2">{option.icon}</span>}
                                    {option.label}
                                </button>
                            ))
                        )}
                    </div>
                )}
            </div>

            {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
        </div>
    );
}