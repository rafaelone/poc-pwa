# PWA Apple POC - Guia Completo

Este é um projeto POC (Proof of Concept) de Progressive Web App configurado para ser submetido na Apple App Store.

## 🚀 Como Rodar Localmente

```bash
npm run dev
```

Acesse http://localhost:3000

## 📋 Pré-requisitos para Apple Store

### 1. Gerar Ícones PWA

Você precisa criar ícones reais nos seguintes tamanhos:

- **192x192 pixels** → `/public/icon-192x192.png`
- **512x512 pixels** → `/public/icon-512x512.png`

**Ferramentas recomendadas:**

- [PWA Builder Image Generator](https://www.pwabuilder.com/imageGenerator)
- [Real Favicon Generator](https://realfavicongenerator.net/)

### 2. Fazer Build de Produção

```bash
npm run build
npm start
```

### 3. Hospedar com HTTPS

A PWA **PRECISA** estar em HTTPS para funcionar. Opções:

**Opção A - Vercel (Recomendado - Grátis):**

```bash
npm i -g vercel
vercel
```

**Opção B - Netlify:**

```bash
npm i -g netlify-cli
netlify deploy --prod
```

**Opção C - Cloudflare Pages, Railway, Render, etc.**

### 4. Testar a PWA

Após hospedar, teste em:

- Chrome DevTools → Application → Manifest
- Chrome DevTools → Application → Service Workers
- Lighthouse (Performance, PWA, etc.)

## 🍎 Como Submeter na Apple Store

### Método 1: PWABuilder (Mais Fácil)

1. Acesse [PWABuilder.com](https://www.pwabuilder.com/)
2. Cole a URL da sua PWA hospedada (ex: https://seu-app.vercel.app)
3. Clique em "Start"
4. Escolha "iOS" no menu de plataformas
5. Clique em "Generate Package"
6. Baixe o arquivo `.zip` com o projeto Xcode

**Requisitos:**

- macOS com Xcode instalado
- Conta Apple Developer ($99/ano)

### Método 2: Capacitor (Mais Controle)

```bash
# Instalar Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/ios

# Inicializar
npx cap init "PWA Apple POC" com.seunome.pwaapple

# Adicionar iOS
npx cap add ios

# Build do Next.js
npm run build

# Copiar assets
npx cap copy ios

# Abrir no Xcode
npx cap open ios
```

No Xcode:

1. Configure seu Apple Developer Team
2. Configure Bundle Identifier único
3. Adicione ícones e splash screens
4. Archive e suba para App Store Connect

### Método 3: Wrapper Nativo Manual

Criar um projeto Swift/SwiftUI com WKWebView apontando para sua URL.

## 📱 Configurações Importantes do Manifest

O arquivo `/public/manifest.json` já está configurado com:

- ✅ `display: "standalone"` - App funciona como nativo
- ✅ `icons` com tamanhos corretos
- ✅ `start_url` e `scope` definidos
- ✅ `theme_color` e `background_color`
- ✅ `screenshots` para preview na store

## 🔧 Service Worker

O Service Worker em `/public/sw.js` implementa:

- Cache de recursos estáticos
- Estratégia Network First
- Fallback para cache offline

## ✅ Checklist Antes de Submeter

- [ ] PWA hospedada em HTTPS
- [ ] Ícones reais (não placeholder)
- [ ] Screenshots do app para App Store
- [ ] Testado no Safari iOS
- [ ] Service Worker funcionando
- [ ] Manifest.json válido
- [ ] Lighthouse PWA score > 90
- [ ] Conta Apple Developer ativa
- [ ] App Store Connect configurado

## 📝 Informações para App Store Connect

Prepare essas informações:

1. **Nome do App**: PWA Apple POC
2. **Categoria**: Produtividade
3. **Descrição**: Proof of concept de PWA...
4. **Keywords**: pwa, progressive, web, app
5. **Screenshots**:
   - iPhone 6.7" (1290x2796)
   - iPad Pro 12.9" (2048x2732)
6. **Ícone**: 1024x1024 (sem transparência)
7. **Privacy Policy URL** (obrigatório)
8. **Support URL** (obrigatório)

## 🚨 Problemas Comuns

### Service Worker não registra

- Certifique-se de estar em HTTPS
- Verifique o console do navegador
- Limpe o cache e recarregue

### PWA não instala no iOS

- Precisa estar em Safari (não Chrome)
- Verifique se manifest.json está acessível
- Confirme apple-touch-icon está presente

### Apple rejeita o app

- Precisa ter funcionalidade além de só webview
- Adicione recursos nativos (notificações, camera, etc.)
- Garanta boa performance e UX

## 🔗 Links Úteis

- [PWABuilder Documentation](https://docs.pwabuilder.com/)
- [Capacitor iOS Guide](https://capacitorjs.com/docs/ios)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)

## 💡 Dicas

1. **Comece simples**: Use PWABuilder primeiro
2. **Teste muito**: Safari iOS se comporta diferente do Chrome
3. **Performance**: Apple valoriza apps rápidos e responsivos
4. **Recursos nativos**: Adicione pelo menos um recurso nativo (notificações push, câmera, etc.) para aumentar chances de aprovação
5. **Documentação**: Prepare uma boa descrição e screenshots profissionais

## 🎯 Next Steps

Após aprovação:

- Configure CI/CD para atualizações automáticas
- Implemente analytics
- Adicione testes E2E
- Configure notificações push
- Implemente deep linking
