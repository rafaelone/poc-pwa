# 🚀 Deploy Rápido - PWA Apple POC

## Método 1: Vercel (Mais Rápido - 2 minutos)

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Seguir o prompt (aperte Enter para aceitar os defaults)
# 4. Sua URL: https://pwa-apple-poc.vercel.app
```

**Vantagens:**

- ✅ HTTPS automático
- ✅ Deploy em segundos
- ✅ CDN global
- ✅ Gratuito

## Método 2: Netlify

```bash
# 1. Instalar Netlify CLI
npm i -g netlify-cli

# 2. Build
npm run build

# 3. Deploy
netlify deploy --prod --dir=.next

# Ou conectar ao Git:
netlify init
```

## Método 3: Cloudflare Pages

1. Acesse [dash.cloudflare.com](https://dash.cloudflare.com)
2. Pages → Create a project
3. Conecte seu repositório Git
4. Build settings:
   - Build command: `npm run build`
   - Build output directory: `.next`
   - Framework: Next.js

## Após Deploy

1. **Teste a PWA:**

   ```
   https://sua-url.vercel.app
   ```

2. **Valide com Lighthouse:**
   - Abra DevTools → Lighthouse
   - Rode o audit PWA
   - Score deve ser > 90

3. **Teste instalação:**
   - Safari iOS → Compartilhar → Adicionar à Tela de Início
   - Chrome Desktop → Ícone de instalação na barra de URL

4. **Próximo passo:**
   - Vá para [pwabuilder.com](https://www.pwabuilder.com/)
   - Cole sua URL
   - Gere o pacote iOS
   - Faça upload na App Store Connect

## Variáveis de Ambiente

Se sua PWA precisar de env vars, configure na plataforma:

**Vercel:**

```bash
vercel env add NEXT_PUBLIC_API_URL
```

**Netlify:**

```bash
netlify env:set NEXT_PUBLIC_API_URL "https://api.example.com"
```

## URLs Importantes

Depois do deploy, anote:

- 🌐 **URL Produção**: https://seu-app.vercel.app
- 📱 **Manifest**: https://seu-app.vercel.app/manifest.json
- ⚙️ **Service Worker**: https://seu-app.vercel.app/sw.js
