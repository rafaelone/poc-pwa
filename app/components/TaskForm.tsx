'use client';

interface Task {
  category: 'trabalho' | 'pessoal' | 'estudos' | 'outros';
  priority: 'baixa' | 'média' | 'alta';
}

interface NewTask {
  title: string;
  description: string;
  category: Task['category'];
  priority: Task['priority'];
  dueDate: string;
}

interface TaskFormProps {
  newTask: NewTask;
  setNewTask: (task: NewTask) => void;
  onSubmit: () => void;
  onCancel: () => void;
  categories: readonly string[];
  priorities: readonly string[];
  categoryEmojis: Record<string, string>;
}

export default function TaskForm({
  newTask,
  setNewTask,
  onSubmit,
  onCancel,
  categories,
  priorities,
  categoryEmojis,
}: TaskFormProps) {
  return (
    <div className="bg-white border-2 border-blue-200 rounded-lg shadow-lg p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4 text-gray-900">
        ✨ Nova Tarefa
      </h3>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Título da tarefa"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        <textarea
          placeholder="Descrição (opcional)"
          value={newTask.description}
          onChange={(e) =>
            setNewTask({ ...newTask, description: e.target.value })
          }
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          rows={3}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={newTask.category}
            onChange={(e) =>
              setNewTask({
                ...newTask,
                category: e.target.value as Task['category'],
              })
            }
            className="px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {categoryEmojis[cat]}{' '}
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
          <select
            value={newTask.priority}
            onChange={(e) =>
              setNewTask({
                ...newTask,
                priority: e.target.value as Task['priority'],
              })
            }
            className="px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            {priorities.map((pri) => (
              <option key={pri} value={pri}>
                {pri.charAt(0).toUpperCase() + pri.slice(1)}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={newTask.dueDate}
            onChange={(e) =>
              setNewTask({ ...newTask, dueDate: e.target.value })
            }
            className="px-4 py-3 border-2 border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={onSubmit}
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-md hover:shadow-lg"
          >
            ✅ Adicionar
          </button>
          <button
            onClick={onCancel}
            className="px-6 py-3 bg-white text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg"
          >
            ✖️ Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
