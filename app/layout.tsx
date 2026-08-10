import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'TaskFlow - Gerenciador de Tarefas',
  description:
    'Organize suas tarefas e projetos de forma simples e eficiente. Gerencie suas atividades por categoria, prioridade e muito mais.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'TaskFlow',
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  keywords: [
    'tarefas',
    'produtividade',
    'organização',
    'gerenciador',
    'todo',
    'task manager',
  ],
  authors: [{ name: 'TaskFlow Team' }],
  creator: 'TaskFlow',
  publisher: 'TaskFlow',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0070f3',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="application-name" content="TaskFlow" />
        <meta name="apple-mobile-web-app-title" content="TaskFlow" />
      </head>
      <body className="min-h-full flex flex-col bg-gray-50">
        {/* Navegação Global */}
        <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link
                href="/"
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <span className="text-2xl">📋</span>
                <span className="text-xl font-bold text-gray-900">
                  TaskFlow
                </span>
              </Link>

              {/* Links de Navegação */}
              <div className="flex gap-2">
                <Link
                  href="/"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  <span>📋</span>
                  <span className="hidden sm:inline">Tarefas</span>
                </Link>
                <Link
                  href="/estatisticas"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  <span>📊</span>
                  <span className="hidden sm:inline">Estatísticas</span>
                </Link>
                <Link
                  href="/sobre"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  <span>ℹ️</span>
                  <span className="hidden sm:inline">Sobre</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Conteúdo das Páginas */}
        <div className="flex-1">{children}</div>

        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(
                    function(registration) {
                      console.log('✅ Service Worker registrado com sucesso');
                      
                      // Verificar atualizações
                      registration.addEventListener('updatefound', function() {
                        console.log('🔄 Atualização do Service Worker encontrada');
                      });
                    },
                    function(err) {
                      console.error('❌ Falha ao registrar Service Worker:', err);
                    }
                  );
                });
              } else {
                console.warn('⚠️ Service Workers não são suportados neste navegador');
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
