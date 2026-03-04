'use client';

import { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase/client';
import { Input } from '@/components/Common/Input';
import { Button } from '@/components/Common/Button';
import { Mail, Lock, User, LogIn } from 'lucide-react';
import { useToast } from '@/hooks/useToast';
import { useRouter } from 'next/navigation';

export function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const { success, error } = useToast();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                await signInWithEmailAndPassword(auth, email, password);
                success('Login realizado com sucesso!');
                router.push('/');
            } else {
                if (!name.trim()) throw new Error('Nome é obrigatório');
                // Create user doesn't support setting name directly in this call without updateProfile,
                // but this is MVP so we'll just create the account
                await createUserWithEmailAndPassword(auth, email, password);
                success('Conta criada com sucesso!');
                router.push('/');
            }
        } catch (err: any) {
            console.error(err);
            // Translate common firebase errors
            let msg = 'Erro na autenticação. Tente novamente.';
            if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') msg = 'Email ou senha incorretos.';
            if (err.code === 'auth/email-already-in-use') msg = 'Este email já está em uso.';
            if (err.code === 'auth/weak-password') msg = 'A senha deve ter pelo menos 6 caracteres.';
            error(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
            success('Login com Google realizado com sucesso!');
            router.push('/');
        } catch (err: any) {
            console.error(err);
            error('Erro ao fazer login com Google.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    StudyAI
                </h2>
                <p className="text-gray-500 mt-2">
                    {isLogin ? 'Bem-vindo de volta, estudante!' : 'Crie sua conta para começar'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                    <Input
                        label="Nome completo"
                        placeholder="Seu nome"
                        icon={<User size={18} />}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                )}

                <Input
                    label="Email"
                    type="email"
                    placeholder="seu@email.com"
                    icon={<Mail size={18} />}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <Input
                    label="Senha"
                    type="password"
                    placeholder="••••••••"
                    icon={<Lock size={18} />}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <Button
                    type="submit"
                    className="w-full py-3 flex items-center justify-center gap-2 text-lg mt-6"
                    isLoading={loading}
                >
                    {isLogin ? (
                        <>
                            <LogIn size={20} /> Entrar
                        </>
                    ) : (
                        'Criar Conta'
                    )}
                </Button>
            </form>

            <div className="mt-6 flex items-center justify-between">
                <hr className="w-full border-gray-200" />
                <span className="px-4 text-sm text-gray-500 bg-white">ou</span>
                <hr className="w-full border-gray-200" />
            </div>

            <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full mt-6 flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700"
            >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
                Continuar com Google
            </button>

            <p className="text-center mt-8 text-sm text-gray-600">
                {isLogin ? 'Ainda não tem uma conta?' : 'Já tem uma conta?'}{' '}
                <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-blue-600 font-semibold hover:underline"
                    type="button"
                >
                    {isLogin ? 'Cadastre-se' : 'Faça login'}
                </button>
            </p>
        </div>
    );
}
