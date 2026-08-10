'use client';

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

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  categoryEmojis: Record<string, string>;
  priorityColors: Record<string, string>;
}

export default function TaskCard({
  task,
  onToggleComplete,
  onDelete,
  categoryEmojis,
  priorityColors,
}: TaskCardProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-sm p-6 transition-all hover:shadow-md ${
        task.completed ? 'opacity-75' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
            task.completed
              ? 'bg-green-600 border-green-600 shadow-md'
              : 'border-gray-300 hover:border-blue-600 hover:bg-blue-50'
          }`}
        >
          {task.completed && (
            <span className="text-white text-sm font-bold">✓</span>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3
                className={`text-lg font-semibold ${
                  task.completed
                    ? 'line-through text-gray-500'
                    : 'text-gray-900'
                }`}
              >
                {task.title}
              </h3>
              {task.description && (
                <p className="text-gray-600 mt-1">{task.description}</p>
              )}
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                  {categoryEmojis[task.category]} {task.category}
                </span>
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                    priorityColors[task.priority]
                  }`}
                >
                  {task.priority}
                </span>
                {task.dueDate && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    📅 {new Date(task.dueDate).toLocaleDateString('pt-BR')}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => onDelete(task.id)}
              className="text-red-500 hover:text-red-700 transition-colors p-2"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
