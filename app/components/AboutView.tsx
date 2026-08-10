export default function AboutView() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          ℹ️ Sobre o TaskFlow
        </h1>
        <p className="text-gray-600">
          Gerenciador de tarefas moderno e eficiente
        </p>
      </div>

      {/* Sobre o App */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          O que é o TaskFlow?
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          O TaskFlow é um gerenciador de tarefas intuitivo e poderoso,
          desenvolvido para ajudá-lo a organizar sua vida pessoal e
          profissional. Com uma interface moderna e recursos completos, você
          pode gerenciar suas tarefas de forma eficiente e aumentar sua
          produtividade.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Desenvolvido como uma Progressive Web App (PWA), o TaskFlow funciona
          em qualquer dispositivo e até mesmo offline, garantindo que você
          sempre tenha acesso às suas tarefas, onde quer que esteja.
        </p>
      </div>

      {/* Recursos */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          ✨ Recursos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">📝</span>
            <div>
              <h3 className="font-semibold text-gray-900">
                Gerenciamento Completo
              </h3>
              <p className="text-sm text-gray-600">
                Crie, edite e organize suas tarefas com facilidade
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">📂</span>
            <div>
              <h3 className="font-semibold text-gray-900">Categorias</h3>
              <p className="text-sm text-gray-600">
                Organize por trabalho, pessoal, estudos e mais
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">🎯</span>
            <div>
              <h3 className="font-semibold text-gray-900">Prioridades</h3>
              <p className="text-sm text-gray-600">
                Defina prioridades alta, média ou baixa
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">📊</span>
            <div>
              <h3 className="font-semibold text-gray-900">Estatísticas</h3>
              <p className="text-sm text-gray-600">
                Acompanhe seu progresso e produtividade
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">💾</span>
            <div>
              <h3 className="font-semibold text-gray-900">
                Armazenamento Local
              </h3>
              <p className="text-sm text-gray-600">
                Seus dados ficam salvos no seu dispositivo
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">📱</span>
            <div>
              <h3 className="font-semibold text-gray-900">Funciona Offline</h3>
              <p className="text-sm text-gray-600">
                Use sem conexão com a internet
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">🎨</span>
            <div>
              <h3 className="font-semibold text-gray-900">Design Moderno</h3>
              <p className="text-sm text-gray-600">
                Interface limpa e intuitiva
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">⚡</span>
            <div>
              <h3 className="font-semibold text-gray-900">
                Rápido e Responsivo
              </h3>
              <p className="text-sm text-gray-600">
                Performance otimizada em todos os dispositivos
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Como Usar */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          📖 Como Usar
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              1. Adicionar Tarefas
            </h3>
            <p className="text-gray-700">
              Clique no botão "+ Nova Tarefa" para criar uma nova tarefa.
              Preencha o título, descrição (opcional), categoria, prioridade e
              data de vencimento.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              2. Gerenciar Tarefas
            </h3>
            <p className="text-gray-700">
              Marque tarefas como concluídas clicando no círculo ao lado. Delete
              tarefas que não são mais necessárias usando o ícone de lixeira.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              3. Filtrar e Organizar
            </h3>
            <p className="text-gray-700">
              Use os filtros para visualizar tarefas ativas, concluídas ou
              todas. Filtre por categoria para focar em áreas específicas.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              4. Acompanhar Progresso
            </h3>
            <p className="text-gray-700">
              Acesse a página de Estatísticas para ver seu progresso, taxa de
              conclusão e distribuição de tarefas por categoria e prioridade.
            </p>
          </div>
        </div>
      </div>

      {/* Privacidade */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          🔒 Privacidade
        </h2>
        <p className="text-gray-700 leading-relaxed mb-3">
          Sua privacidade é importante para nós. O TaskFlow armazena todas as
          suas tarefas localmente no seu dispositivo usando o localStorage do
          navegador.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>
            Nós não coletamos, armazenamos ou compartilhamos seus dados.
          </strong>{' '}
          Todas as informações ficam apenas no seu dispositivo e você tem
          controle total sobre elas.
        </p>
      </div>

      {/* Tecnologia */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          ⚙️ Tecnologia
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          O TaskFlow foi desenvolvido utilizando tecnologias modernas e
          confiáveis:
        </p>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-center gap-2">
            <span className="text-blue-600">▪</span>
            <strong>Next.js 16</strong> - Framework React de última geração
          </li>
          <li className="flex items-center gap-2">
            <span className="text-blue-600">▪</span>
            <strong>React 19</strong> - Biblioteca JavaScript para interfaces
          </li>
          <li className="flex items-center gap-2">
            <span className="text-blue-600">▪</span>
            <strong>TypeScript</strong> - Tipagem estática para código mais
            seguro
          </li>
          <li className="flex items-center gap-2">
            <span className="text-blue-600">▪</span>
            <strong>Tailwind CSS</strong> - Framework CSS para design responsivo
          </li>
          <li className="flex items-center gap-2">
            <span className="text-blue-600">▪</span>
            <strong>PWA</strong> - Progressive Web App para experiência nativa
          </li>
        </ul>
      </div>

      {/* Versão */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 text-white text-center">
        <div className="text-5xl mb-3">📋</div>
        <h2 className="text-2xl font-bold mb-2">TaskFlow</h2>
        <p className="text-blue-100 mb-1">Versão 1.0.0</p>
        <p className="text-sm text-blue-100">
          © 2026 TaskFlow. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}
