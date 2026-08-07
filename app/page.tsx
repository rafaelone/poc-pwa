export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-2xl w-full space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-gray-900">🚀 PWA Apple POC</h1>
          <p className="text-xl text-gray-600">
            Proof of Concept de Progressive Web App para Apple Store
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-gray-800">
              ✅ Recursos PWA Configurados
            </h2>
            <ul className="text-left space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Manifest.json
                configurado
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Service Worker ativo
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Ícones PWA (precisa
                gerar)
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Apple Web App metadata
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Modo standalone
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              📱 Próximos Passos
            </h3>
            <ol className="text-left space-y-2 text-sm text-gray-600">
              <li>1. Gerar ícones reais (192x192 e 512x512)</li>
              <li>2. Fazer build de produção</li>
              <li>3. Hospedar em HTTPS</li>
              <li>4. Usar PWABuilder para gerar pacote iOS</li>
              <li>5. Submeter na App Store Connect</li>
            </ol>
          </div>
        </div>

        <div className="text-sm text-gray-500">Desenvolvido com Next.js 16</div>
      </div>
    </main>
  );
}
