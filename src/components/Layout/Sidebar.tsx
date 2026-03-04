'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Book, RotateCcw, Home } from 'lucide-react';

export function Sidebar() {
    const pathname = usePathname();

    const items = [
        { href: '/', label: 'Dashboard', icon: <Home size={20} /> },
        { href: '/materials', label: 'Materiais', icon: <Book size={20} /> },
        { href: '/reviews', label: 'Revisões', icon: <RotateCcw size={20} /> },
    ];

    return (
        <aside className="w-64 bg-white shadow-md h-screen hidden lg:block">
            <div className="p-6">
                <h2 className="text-xl font-bold text-primary mb-8">StudyAI</h2>
                <nav className="space-y-4">
                    {items.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${pathname === item.href
                                    ? 'bg-primary text-white'
                                    : 'text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {item.icon}
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </aside>
    );
}