'use client';

import { useState, useEffect } from 'react';
import StatsCard from './StatsCard';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';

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

const CATEGORIES = ['trabalho', 'pessoal', 'estudos', 'outros'] as const;
const PRIORITIES = ['baixa', 'média', 'alta'] as const;

const categoryEmojis = {
  trabalho: '💼',
  pessoal: '🏠',
  estudos: '📚',
  outros: '📌',
};

const priorityColors = {
  baixa: 'bg-green-500 text-white',
  média: 'bg-yellow-500 text-white',
  alta: 'bg-red-500 text-white',
};

// Função para gerar tarefas de exemplo
function getExampleTasks(): Task[] {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);

  return [
    {
      id: '1',
      title: '📱 Bem-vindo ao TaskFlow!',
      description:
        'Este é um gerenciador de tarefas completo e funcional. Você pode adicionar, editar, remover e marcar tarefas como concluídas. Experimente agora!',
      category: 'pessoal',
      completed: false,
      priority: 'alta',
      createdAt: new Date().toISOString(),
      dueDate: tomorrow.toISOString().split('T')[0],
    },
    {
      id: '2',
      title: '✅ Marque esta tarefa como concluída',
      description:
        'Clique no checkbox ao lado para marcar como concluída. Veja como funciona!',
      category: 'pessoal',
      completed: false,
      priority: 'média',
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      title: '📊 Veja suas estatísticas',
      description:
        'Clique no menu "Estatísticas" para ver métricas detalhadas do seu progresso.',
      category: 'estudos',
      completed: false,
      priority: 'média',
      createdAt: new Date().toISOString(),
      dueDate: nextWeek.toISOString().split('T')[0],
    },
    {
      id: '4',
      title: '💼 Exemplo de tarefa de trabalho',
      description:
        'Organize suas tarefas por categoria: Trabalho, Pessoal, Estudos ou Outros.',
      category: 'trabalho',
      completed: false,
      priority: 'alta',
      createdAt: new Date().toISOString(),
    },
    {
      id: '5',
      title: '🎯 Tarefa já concluída',
      description:
        'Este é um exemplo de tarefa concluída. Use os filtros para visualizar apenas tarefas ativas ou concluídas.',
      category: 'pessoal',
      completed: true,
      priority: 'baixa',
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '6',
      title: '🗑️ Você pode excluir tarefas',
      description:
        'Clique no botão de lixeira para remover qualquer tarefa que não precisar mais.',
      category: 'outros',
      completed: false,
      priority: 'baixa',
      createdAt: new Date().toISOString(),
    },
  ];
}

export default function TaskManager() {
  // Estado para controlar se já carregou do localStorage (evita hydration mismatch)
  const [isClient, setIsClient] = useState(false);

  // Inicializar com array vazio para match com SSR
  const [tasks, setTasks] = useState<Task[]>([]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [filter, setFilter] = useState<'todas' | 'ativas' | 'concluídas'>(
    'todas',
  );
  const [categoryFilter, setCategoryFilter] = useState<string>('todas');

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: 'pessoal' as Task['category'],
    priority: 'média' as Task['priority'],
    dueDate: '',
  });

  // Carregar dados do localStorage apenas no cliente (após hidratação)
  useEffect(() => {
    setIsClient(true);

    const savedTasks = localStorage.getItem('taskflow-tasks');
    if (savedTasks) {
      try {
        const parsed = JSON.parse(savedTasks);
        // Se não tem nenhuma tarefa, adicionar exemplos
        if (!parsed || parsed.length === 0) {
          const exampleTasks = getExampleTasks();
          setTasks(exampleTasks);
          localStorage.setItem('taskflow-tasks', JSON.stringify(exampleTasks));
        } else {
          setTasks(parsed);
        }
      } catch (error) {
        console.error('Erro ao carregar tarefas:', error);
        const exampleTasks = getExampleTasks();
        setTasks(exampleTasks);
        localStorage.setItem('taskflow-tasks', JSON.stringify(exampleTasks));
      }
    } else {
      // Adicionar tarefas de exemplo na primeira vez
      const exampleTasks = getExampleTasks();
      setTasks(exampleTasks);
      localStorage.setItem('taskflow-tasks', JSON.stringify(exampleTasks));
    }
  }, []);

  // Salvar tarefas no localStorage sempre que mudarem (só no cliente)
  useEffect(() => {
    if (isClient && tasks.length >= 0) {
      localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
    }
  }, [tasks, isClient]);

  const addTask = () => {
    if (!newTask.title.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      ...newTask,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks([task, ...tasks]);
    setNewTask({
      title: '',
      description: '',
      category: 'pessoal',
      priority: 'média',
      dueDate: '',
    });
    setShowAddForm(false);
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'ativas' && task.completed) return false;
    if (filter === 'concluídas' && !task.completed) return false;
    if (categoryFilter !== 'todas' && task.category !== categoryFilter)
      return false;
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    active: tasks.filter((t) => !t.completed).length,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">📋 TaskFlow</h1>
        <p className="text-gray-600">Gerencie suas tarefas com eficiência</p>
      </div>

      {/* Estatísticas */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        suppressHydrationWarning
      >
        <StatsCard value={stats.total} label="Total" variant="default" />
        <StatsCard value={stats.active} label="Ativas" variant="blue" />
        <StatsCard value={stats.completed} label="Concluídas" variant="green" />
        <StatsCard
          value={`${stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%`}
          label="Progresso"
          variant="purple"
        />
      </div>

      {/* Filtros e Botão Adicionar */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('todas')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all shadow-sm ${
                filter === 'todas'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📋 Todas
            </button>
            <button
              onClick={() => setFilter('ativas')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all shadow-sm ${
                filter === 'ativas'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ⚡ Ativas
            </button>
            <button
              onClick={() => setFilter('concluídas')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all shadow-sm ${
                filter === 'concluídas'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ✅ Concluídas
            </button>
          </div>

          <div className="flex gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border-2 border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="todas">Todas categorias</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {categoryEmojis[cat]}{' '}
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>

            <button
              onClick={() => setShowAddForm(true)}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all shadow-md hover:shadow-lg"
            >
              ✨ Nova Tarefa
            </button>
          </div>
        </div>
      </div>

      {/* Formulário de Nova Tarefa */}
      {showAddForm && (
        <TaskForm
          newTask={newTask}
          setNewTask={setNewTask}
          onSubmit={addTask}
          onCancel={() => setShowAddForm(false)}
          categories={CATEGORIES}
          priorities={PRIORITIES}
          categoryEmojis={categoryEmojis}
        />
      )}

      {/* Lista de Tarefas */}
      <div className="space-y-4" suppressHydrationWarning>
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <p className="text-gray-500 text-lg">
              {filter === 'concluídas'
                ? 'Nenhuma tarefa concluída ainda'
                : 'Nenhuma tarefa encontrada. Adicione uma nova tarefa!'}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={toggleComplete}
              onDelete={deleteTask}
              categoryEmojis={categoryEmojis}
              priorityColors={priorityColors}
            />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-sm text-gray-500">
        <p>TaskFlow v1.0 - Gerenciador de Tarefas</p>
      </div>
    </div>
  );
}
