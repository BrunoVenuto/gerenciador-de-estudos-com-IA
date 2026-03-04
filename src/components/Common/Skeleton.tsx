'use client';

interface SkeletonProps {
    count?: number;
    height?: string;
    width?: string;
    borderRadius?: string;
    className?: string;
}

export function Skeleton({
    count = 1,
    height = '20px',
    width = '100%',
    borderRadius = '8px',
    className = '',
}: SkeletonProps) {
    return (
        <>
            {Array.from({ length: count }).map((_, idx) => (
                <div
                    key={idx}
                    className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer ${className}`}
                    style={{
                        height,
                        width,
                        borderRadius,
                        marginBottom: idx < count - 1 ? '12px' : '0',
                    }}
                />
            ))}

            <style>{`
        @keyframes shimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
        
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
        </>
    );
}