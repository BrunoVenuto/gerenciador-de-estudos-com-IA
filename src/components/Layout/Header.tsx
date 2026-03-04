'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/Common/Button';
import { Menu, LogOut } from 'lucide-react';
import { useState } from 'react';

export function Header() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    return (
        <header className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold text-primary">
                    📚 StudyAI
                </Link>

                <nav className="hidden md:flex items-center gap-6">
                    {user && (
                        <>
                            <Link href="/" className="hover:text-primary">
                                Dashboard
                            </Link>
                            <Link href="/materials" className="hover:text-primary">
                                Materiais
                            </Link>
                            <Link href="/reviews" className="hover:text-primary">
                                Revisões
                            </Link>
                        </>
                    )}
                </nav>

                <div className="flex items-center gap-4">
                    {user && (
                        <>
                            <span className="text-sm text-gray-600">{user.email}</span>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleLogout}
                                className="flex items-center gap-2"
                            >
                                <LogOut size={16} />
                                Sair
                            </Button>
                        </>
                    )}
                    <button
                        className="md:hidden"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <Menu size={24} />
                    </button>
                </div>
            </div>

            {menuOpen && (
                <nav className="md:hidden bg-gray-50 px-4 py-3 space-y-2">
                    <Link href="/" className="block py-2 hover:text-primary">
                        Dashboard
                    </Link>
                    <Link href="/materials" className="block py-2 hover:text-primary">
                        Materiais
                    </Link>
                    <Link href="/reviews" className="block py-2 hover:text-primary">
                        Revisões
                    </Link>
                </nav>
            )}
        </header>
    );
}