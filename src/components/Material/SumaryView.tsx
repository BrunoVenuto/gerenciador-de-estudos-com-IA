'use client';

import { AIContent } from '@/lib/firebase/types';
import ReactMarkdown from 'react-markdown';

interface SummaryViewProps {
    content: AIContent;
}

export function SummaryView({ content }: SummaryViewProps) {
    return (
        <div className="prose prose-sm max-w-none">
            <div className="mb-4 text-sm text-gray-500">
                Gerado com {content.model} • {content.tokensEstimated} tokens
            </div>

            <ReactMarkdown
                components={{
                    h1: ({ node, ...props }) => <h1 className="text-2xl font-bold mt-4 mb-2" {...props} />,
                    h2: ({ node, ...props }) => <h2 className="text-xl font-bold mt-3 mb-2" {...props} />,
                    h3: ({ node, ...props }) => <h3 className="text-lg font-semibold mt-2 mb-1" {...props} />,
                    p: ({ node, ...props }) => <p className="mb-3" {...props} />,
                    ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-3" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-3" {...props} />,
                    code: ({ node, ...props }) => (
                        <code className="bg-gray-100 px-2 py-1 rounded text-sm" {...props} />
                    ),
                    blockquote: ({ node, ...props }) => (
                        <blockquote className="border-l-4 border-primary pl-4 italic text-gray-600 my-3" {...props} />
                    ),
                }}
            >
                {content.summary}
            </ReactMarkdown>
        </div>
    );
}