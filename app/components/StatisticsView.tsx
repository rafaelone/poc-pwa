'use client';

import { useState, useEffect } from 'react';
import StatsCard from './StatsCard';

interface Task {
  id: string;
  title: string;
  description: string;
  category: 'trabalho' | 'pessoal' | 'estudos' | 'outros';
  completed: boolean;
  priority: 'baixa' | 'média' | 'alta';
  createdAt: string;
  dueDate?: string;
}

const categoryEmojis = {
  trabalho: '💼',
  pessoal: '🏠',
  estudos: '📚',
  outros: '📌',
};

export default function StatisticsView() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem('taskflow-tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  const completed = tasks.filter((t) => t.completed).length;
  const active = tasks.filter((t) => !t.completed).length;

  const stats = {
    total: tasks.length,
    completed,
    active,
    byCategory: {
      trabalho: tasks.filter((t) => t.category === 'trabalho').length,
      pessoal: tasks.filter((t) => t.category === 'pessoal').length,
      estudos: tasks.filter((t) => t.category === 'estudos').length,
      outros: tasks.filter((t) => t.category === 'outros').length,
    },
    byPriority: {
      alta: tasks.filter((t) => t.priority === 'alta').length,
      média: tasks.filter((t) => t.priority === 'média').length,
      baixa: tasks.filter((t) => t.priority === 'baixa').length,
    },
    completionRate:
      tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          📊 Estatísticas
        </h1>
        <p className="text-gray-600">Acompanhe seu progresso e produtividade</p>
      </div>

      {/* Resumo Geral */}
      <div
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        suppressHydrationWarning
      >
        <StatsCard
          value={stats.total}
          label="Total de Tarefas"
          variant="default"
        />
        <StatsCard value={stats.active} label="Tarefas Ativas" variant="blue" />
        <StatsCard value={stats.completed} label="Concluídas" variant="green" />
        <StatsCard
          value={`${stats.completionRate}%`}
          label="Taxa de Conclusão"
          variant="purple"
        />
      </div>

      {/* Por Categoria */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Tarefas por Categoria
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(stats.byCategory).map(([category, count]) => (
            <div
              key={category}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">
                  {categoryEmojis[category as keyof typeof categoryEmojis]}
                </span>
                <span className="font-medium text-gray-900 capitalize">
                  {category}
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Por Prioridade */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Tarefas por Prioridade
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-red-50 rounded-lg">
            <div className="text-3xl font-bold text-red-600 mb-2">
              {stats.byPriority.alta}
            </div>
            <div className="text-sm font-medium text-red-800">
              Prioridade Alta
            </div>
          </div>
          <div className="p-6 bg-yellow-50 rounded-lg">
            <div className="text-3xl font-bold text-yellow-600 mb-2">
              {stats.byPriority.média}
            </div>
            <div className="text-sm font-medium text-yellow-800">
              Prioridade Média
            </div>
          </div>
          <div className="p-6 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {stats.byPriority.baixa}
            </div>
            <div className="text-sm font-medium text-green-800">
              Prioridade Baixa
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico de Progresso */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Progresso Geral
        </h2>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Tarefas Concluídas
              </span>
              <span className="text-sm font-medium text-gray-900">
                {stats.completed} de {stats.total}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-green-600 h-4 rounded-full transition-all duration-300"
                style={{ width: `${stats.completionRate}%` }}
              />
            </div>
          </div>

          {tasks.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">
                Nenhuma tarefa encontrada. Comece adicionando tarefas para ver
                suas estatísticas!
              </p>
              <a
                href="/"
                className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Adicionar Primeira Tarefa
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Insights */}
      {tasks.length > 0 && (
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
          <h2 className="text-2xl font-semibold mb-4">💡 Insights</h2>
          <div className="space-y-2">
            <p>
              • Você tem{' '}
              <span className="font-bold">{stats.active} tarefas ativas</span>{' '}
              para concluir
            </p>
            <p>
              • Sua taxa de conclusão é de{' '}
              <span className="font-bold">{stats.completionRate}%</span>
            </p>
            {stats.byPriority.alta > 0 && (
              <p>
                • Você tem{' '}
                <span className="font-bold">
                  {stats.byPriority.alta} tarefas
                </span>{' '}
                de alta prioridade
              </p>
            )}
            {stats.completionRate === 100 && tasks.length > 0 && (
              <p className="text-yellow-300 font-bold">
                🎉 Parabéns! Você concluiu todas as suas tarefas!
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
