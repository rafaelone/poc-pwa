export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-linear-to-br from-blue-50 to-indigo-100">
      <div className="max-w-2xl w-full space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-gray-900">📋 TaskFlow</h1>
          <p className="text-xl text-gray-600">
            Gerenciador de Tarefas Moderno e Eficiente
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-gray-800">
              ✨ Recursos do Aplicativo
            </h2>
            <ul className="text-left space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Interface moderna e
                intuitiva
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Funciona offline
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Sincronização em tempo
                real
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Notificações
                inteligentes
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Multiplataforma
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              🚀 Comece Agora
            </h3>
            <p className="text-sm text-gray-600">
              Organize suas tarefas, gerencie projetos e aumente sua
              produtividade
            </p>
          </div>
        </div>

        <div className="text-sm text-gray-500">
          TaskFlow v1.0 - Desenvolvido com Next.js
        </div>
      </div>
    </main>
  );
}
