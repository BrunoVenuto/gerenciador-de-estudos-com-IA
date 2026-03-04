'use client';

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { Button } from './Button';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    isLoading?: boolean;
}

export function Pagination({
    currentPage,
    totalPages,
    onPageChange,
    isLoading = false,
}: PaginationProps) {
    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const maxVisible = 5;

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);

            if (currentPage > 3) {
                pages.push('...');
            }

            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (currentPage < totalPages - 2) {
                pages.push('...');
            }

            pages.push(totalPages);
        }

        return pages;
    };

    return (
        <div className="flex items-center justify-center gap-2 mt-8">
            <Button
                onClick={() => onPageChange(1)}
                disabled={currentPage === 1 || isLoading}
                variant="outline"
                size="sm"
                title="Primeira página"
            >
                <ChevronsLeft size={16} />
            </Button>

            <Button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1 || isLoading}
                variant="outline"
                size="sm"
                title="Página anterior"
            >
                <ChevronLeft size={16} />
            </Button>

            <div className="flex gap-1">
                {getPageNumbers().map((page, idx) => (
                    <div key={idx}>
                        {page === '...' ? (
                            <span className="px-2 py-2 text-gray-500">...</span>
                        ) : (
                            <Button
                                onClick={() => onPageChange(page as number)}
                                disabled={isLoading}
                                variant={currentPage === page ? 'primary' : 'outline'}
                                size="sm"
                                className={currentPage === page ? 'font-bold' : ''}
                            >
                                {page}
                            </Button>
                        )}
                    </div>
                ))}
            </div>

            <Button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages || isLoading}
                variant="outline"
                size="sm"
                title="Próxima página"
            >
                <ChevronRight size={16} />
            </Button>

            <Button
                onClick={() => onPageChange(totalPages)}
                disabled={currentPage === totalPages || isLoading}
                variant="outline"
                size="sm"
                title="Última página"
            >
                <ChevronsRight size={16} />
            </Button>

            <span className="text-sm text-gray-600 ml-4">
                Página {currentPage} de {totalPages}
            </span>
        </div>
    );
}