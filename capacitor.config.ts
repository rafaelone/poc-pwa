import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.taskflow.app',
  appName: 'TaskFlow',
  webDir: 'out', // Next.js static export
  server: {
    // Para desenvolvimento local, descomente:
    // url: 'http://localhost:3000',
    // cleartext: true,
  },
  ios: {
    contentInset: 'always',
    limitsNavigationsToAppBoundDomains: false,
    // Habilita debugging web no iOS (remover em produção)
    webContentsDebuggingEnabled: true,
  },
  plugins: {
    // Garante que cookies e storage funcionem
    CapacitorCookies: {
      enabled: true,
    },
    // Suporte a splash screen
    SplashScreen: {
      launchShowDuration: 0,
      launchAutoHide: true,
      backgroundColor: '#ffffff',
      showSpinner: false,
    },
  },
};

export default config;
