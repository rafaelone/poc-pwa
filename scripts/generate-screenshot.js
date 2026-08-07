/**
 * Script OPCIONAL para gerar screenshot da PWA
 * 
 * Screenshots são OPCIONAIS para PWA mas OBRIGATÓRIOS para App Store.
 * Recomendação: Faça screenshots direto no Xcode Simulator quando for submeter.
 * 
 * Para usar este script:
 * 1. npm install --save-dev puppeteer
 * 2. npm run dev (em outro terminal)
 * 3. node scripts/generate-screenshot.js
 */

console.log(`
📸 GERAÇÃO DE SCREENSHOT - OPCIONAL

⚠️  IMPORTANTE: Screenshots são OPCIONAIS para PWA!

PWABuilder pode dar warning sobre screenshots, mas isso NÃO impede:
✅ PWA de funcionar
✅ Service Worker de registrar  
✅ Instalação no iOS
✅ Geração do pacote iOS

QUANDO FAZER SCREENSHOTS:
-------------------------
📱 Para App Store: Faça no Xcode Simulator ao submeter
   - Tamanhos corretos automáticos
   - Upload direto no App Store Connect
   - Capturas reais do app rodando

🌐 Para PWA (opcional): Use este script ou captura manual

INSTRUÇÕES PARA GERAR AGORA (Opcional):
---------------------------------------

1. Instalar Puppeteer:
   npm install --save-dev puppeteer

2. Rodar o servidor:
   npm run dev (em outro terminal)

3. Executar este script:
   node scripts/generate-screenshot.js

OU CAPTURA MANUAL:
-----------------
1. Abra Chrome DevTools (F12)
2. Toggle Device Toolbar (⌘⇧M)
3. Selecione iPhone 14 Pro Max
4. Capture screenshot
5. Redimensione para 1170x2532
6. Salve como public/screenshot.png

RECOMENDAÇÃO:
------------
⭐ Pule screenshots por agora
⭐ Gere o pacote iOS sem eles
⭐ Faça no Xcode quando for submeter na App Store

Pressione Ctrl+C para cancelar ou aguarde para continuar...
`);

// Aguarda 5 segundos antes de tentar usar puppeteer
setTimeout(() => {
  try {
    const puppeteer = require('puppeteer');

    (async () => {
      console.log('🚀 Iniciando Puppeteer...');

      const browser = await puppeteer.launch();
      const page = await browser.newPage();

      // iPhone 14 Pro Max dimensions
      await page.setViewport({
        width: 1170,
        height: 2532,
        deviceScaleFactor: 3,
      });

      console.log('📱 Navegando para http://localhost:3000...');
      await page.goto('http://localhost:3000', {
        waitUntil: 'networkidle0',
      });

      console.log('📸 Capturando screenshot...');
      await page.screenshot({
        path: 'public/screenshot.png',
        fullPage: false,
      });

      await browser.close();

      console.log('✅ Screenshot gerado: public/screenshot.png');
      console.log('📏 Dimensões: 1170x2532 (iPhone 14 Pro Max)');
      console.log('\n🔄 Próximo passo: Fazer deploy novamente');
      console.log('   vercel --prod');
    })();

  } catch (error) {
    console.log('\n⚠️  Puppeteer não instalado.');
    console.log('Para instalar: npm install --save-dev puppeteer\n');
    console.log('Ou capture manualmente como descrito acima.\n');
  }
}, 5000);
