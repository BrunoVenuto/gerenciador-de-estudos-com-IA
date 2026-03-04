'use client';

import { AppLayout } from '@/components/Layout/AppLayout';
import { StatisticCard } from '@/components/Common/StatisticCard';
import { Book, CheckCircle, Clock, Zap } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { EmptyState } from '@/components/Common/EmptyState';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getUserMaterials, getDueFlashcards } from '@/lib/firebase/db';
import { Material, Flashcard } from '@/lib/firebase/types';

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [dueCards, setDueCards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadDashboard();
    }
  }, [user]);

  const loadDashboard = async () => {
    try {
      const [mats, cards] = await Promise.all([
        getUserMaterials(user!.uid),
        getDueFlashcards(user!.uid)
      ]);
      setMaterials(mats);
      setDueCards(cards);
    } catch (err) {
      console.error('Error loading dashboard', err);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { title: 'Materiais de Estudo', value: materials.length, icon: <Book />, bg: 'blue' as const },
    { title: 'Revisões Pendentes', value: dueCards.length, icon: <Clock />, bg: 'red' as const },
    // Dummy data for accurate rate and progress until we implement logs
    { title: 'Taxa de Acerto', value: '85%', icon: <CheckCircle />, bg: 'green' as const },
    { title: 'Dias Ofensiva', value: '3', icon: <Zap />, bg: 'purple' as const },
  ];

  const recentMaterials = materials.slice(0, 3); // Get top 3

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Olá, estudante 👋
        </h1>
        <p className="text-gray-600">
          Acompanhe seu progresso e revise seus materiais.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <StatisticCard
            key={idx}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            backgroundColor={stat.bg}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Materials */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Materiais Recentes
              </h2>
              {materials.length > 0 && (
                <button
                  onClick={() => router.push('/materials')}
                  className="text-primary font-semibold hover:underline"
                >
                  Ver todos
                </button>
              )}
            </div>

            {loading ? (
              <div className="text-center py-6">Carregando...</div>
            ) : recentMaterials.length === 0 ? (
              <EmptyState
                icon="📚"
                title="Nenhum material ainda"
                description="Comece enviando seu primeiro PDF ou texto."
                action={{
                  label: 'Adicionar Material',
                  onClick: () => router.push('/materials')
                }}
              />
            ) : (
              <div className="space-y-4">
                {recentMaterials.map(mat => (
                  <div
                    key={mat.id}
                    onClick={() => router.push(`/materials/${mat.id}`)}
                    className="flex items-center justify-between p-4 border rounded-lg hover:border-primary cursor-pointer transition"
                  >
                    <div>
                      <h3 className="font-semibold">{mat.title}</h3>
                      <p className="text-xs text-gray-500 uppercase">{mat.type}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${mat.status === 'ready' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                      {mat.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Next Reviews */}
        <div>
          <div className="bg-white p-6 rounded-lg shadow-sm h-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Próximas Revisões
              </h2>
            </div>

            {loading ? (
              <div className="text-center py-6">Carregando...</div>
            ) : dueCards.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center h-48 bg-gray-50 rounded-lg p-6">
                <span className="text-4xl mb-3">✨</span>
                <p className="text-gray-600 font-medium">Tudo em dia!</p>
                <p className="text-sm text-gray-500 mt-1">
                  Continue estudando novos materiais.
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center h-48 bg-blue-50 border border-blue-100 rounded-lg p-6">
                <span className="text-4xl mb-3">🧠</span>
                <p className="text-blue-900 font-bold max-w-[200px]">
                  Você tem {dueCards.length} flashcards aguardando revisão!
                </p>
                <button
                  onClick={() => router.push('/reviews')}
                  className="mt-4 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition"
                >
                  Revisar Agora
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
