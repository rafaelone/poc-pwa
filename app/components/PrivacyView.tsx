export default function PrivacyView() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          🔒 Política de Privacidade
        </h1>
        <p className="text-gray-600">
          Última atualização: 10 de Agosto de 2026
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
        {/* Introdução */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            1. Introdução
          </h2>
          <p className="text-gray-700 leading-relaxed">
            O TaskFlow respeita sua privacidade e está comprometido em proteger
            suas informações pessoais. Esta Política de Privacidade explica como
            coletamos, usamos e protegemos seus dados ao usar nosso aplicativo.
          </p>
        </section>

        {/* Coleta de Dados */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            2. Coleta de Dados
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong className="text-gray-900">
              O TaskFlow NÃO coleta, transmite ou compartilha nenhuma informação
              pessoal.
            </strong>
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            Todas as suas tarefas e dados são armazenados localmente no seu
            dispositivo usando a tecnologia localStorage do navegador. Nós não
            temos acesso a essas informações.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-900 font-medium">
              ℹ️ Informações importantes:
            </p>
            <ul className="mt-2 space-y-1 text-blue-800 text-sm">
              <li>• Não coletamos nome, e-mail ou dados de contato</li>
              <li>• Não rastreamos sua localização</li>
              <li>• Não usamos cookies de rastreamento</li>
              <li>• Não compartilhamos dados com terceiros</li>
              <li>• Não enviamos dados para servidores externos</li>
            </ul>
          </div>
        </section>

        {/* Armazenamento Local */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            3. Armazenamento Local
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            O TaskFlow usa o localStorage do navegador para salvar suas tarefas
            diretamente no seu dispositivo. Isso significa que:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>
                Seus dados permanecem apenas no seu dispositivo e sob seu
                controle
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>
                Você pode limpar seus dados a qualquer momento pelo navegador
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Nenhuma sincronização externa ou backup em nuvem</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Funciona completamente offline</span>
            </li>
          </ul>
        </section>

        {/* Uso de Dados */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            4. Uso de Dados
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Como não coletamos dados, não há uso, processamento ou análise de
            informações pessoais. O aplicativo funciona de forma totalmente
            local e offline.
          </p>
        </section>

        {/* Compartilhamento */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            5. Compartilhamento de Informações
          </h2>
          <p className="text-gray-700 leading-relaxed">
            <strong className="text-gray-900">
              Nós não compartilhamos, vendemos ou alugamos suas informações para
              terceiros.
            </strong>{' '}
            Não há integração com serviços de análise, publicidade ou redes
            sociais.
          </p>
        </section>

        {/* Segurança */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            6. Segurança
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Como seus dados ficam armazenados localmente no seu dispositivo, a
            segurança deles depende da segurança do seu dispositivo e navegador.
            Recomendamos:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span>Manter seu dispositivo protegido com senha/biometria</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span>Usar navegadores atualizados</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span>Fazer backup manual dos dados se necessário</span>
            </li>
          </ul>
        </section>

        {/* Direitos do Usuário */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            7. Seus Direitos
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Você tem controle total sobre seus dados:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-purple-600">►</span>
              <span>
                <strong>Acesso:</strong> Seus dados estão sempre acessíveis no
                aplicativo
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600">►</span>
              <span>
                <strong>Exclusão:</strong> Você pode excluir tarefas individuais
                ou limpar todos os dados através das configurações do navegador
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600">►</span>
              <span>
                <strong>Portabilidade:</strong> Seus dados estão em formato JSON
                no localStorage e podem ser exportados
              </span>
            </li>
          </ul>
        </section>

        {/* Menores de Idade */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            8. Menores de Idade
          </h2>
          <p className="text-gray-700 leading-relaxed">
            O TaskFlow pode ser usado por pessoas de todas as idades. Como não
            coletamos dados pessoais, não há riscos relacionados à privacidade
            de menores.
          </p>
        </section>

        {/* Alterações */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            9. Alterações nesta Política
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Podemos atualizar esta Política de Privacidade ocasionalmente.
            Notificaremos sobre mudanças significativas através de uma
            atualização no aplicativo.
          </p>
        </section>

        {/* Contato */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            10. Contato
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Se você tiver dúvidas sobre esta Política de Privacidade, entre em
            contato:
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-gray-700">
              <strong>E-mail:</strong> privacy@taskflow.app
            </p>
            <p className="text-gray-700 mt-1">
              <strong>Website:</strong> www.taskflow.app
            </p>
          </div>
        </section>

        {/* Resumo */}
        <section className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-green-900 mb-3">
            ✅ Resumo: Sua Privacidade é Absoluta
          </h3>
          <p className="text-green-800">
            O TaskFlow é um aplicativo que respeita completamente sua
            privacidade. Não coletamos, não rastreamos e não compartilhamos
            nenhum dado. Tudo fica no seu dispositivo, sob seu controle.
          </p>
        </section>
      </div>

      <div className="mt-6 text-center text-sm text-gray-500">
        <p>TaskFlow © 2026 • Todos os direitos reservados</p>
      </div>
    </div>
  );
}
