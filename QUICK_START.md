# 🚀 Quick Start - PWA Apple POC

## 1️⃣ Rodar Localmente (30 segundos)

```bash
cd pwa-apple-poc
npm run dev
```

Abra: http://localhost:3000

## 2️⃣ Deploy na Vercel (2 minutos)

```bash
# Instalar Vercel CLI (se ainda não tiver)
npm i -g vercel

# Deploy
vercel
```

Sua URL: `https://pwa-apple-poc-xxx.vercel.app`

## 3️⃣ Testar PWA (2 minutos)

1. Acesse sua URL hospedada
2. Abra DevTools → Application
3. Verifique:
   - ✅ Manifest carregado
   - ✅ Service Worker registrado
4. Execute Lighthouse:
   - DevTools → Lighthouse → PWA
   - Score deve ser > 90

## 4️⃣ Gerar Pacote iOS (5 minutos)

```bash
# Acesse PWABuilder
https://www.pwabuilder.com/

# Cole sua URL do Vercel
# Clique em "Publish" → "iOS"
# Baixe o pacote gerado
```

## 5️⃣ Abrir no Xcode (Mac obrigatório)

```bash
# Extrair o .zip baixado
# Abrir o arquivo .xcworkspace
# Selecionar seu Team na aba Signing
# Product → Archive
# Distribute App → App Store Connect
```

## 6️⃣ App Store Connect

1. https://appstoreconnect.apple.com
2. Criar novo app
3. Upload do build (feito via Xcode)
4. Preencher informações e screenshots
5. Submit for Review

---

## 📋 Checklist Mínimo

Antes de submeter:

- [ ] PWA rodando em HTTPS (Vercel/Netlify)
- [ ] Ícone 1024x1024 (sem transparência)
- [ ] Screenshots iPhone 6.7" (1290x2796)
- [ ] Privacy Policy URL
- [ ] Support URL
- [ ] Conta Apple Developer ($99/ano)
- [ ] Mac com Xcode

---

## 🆘 Ajuda Rápida

- **Documentação completa**: Ver `APPLE_STORE_GUIDE.md`
- **Deploy detalhado**: Ver `DEPLOY.md`
- **Overview geral**: Ver `README.md`

---

## ⏱️ Tempo Total Estimado

- Desenvolvimento: ✅ PRONTO
- Deploy: 5 minutos
- Configurar Xcode: 30 minutos
- App Store Connect: 30 minutos
- **Review Apple**: 1-3 dias

Total: ~1-2 horas de trabalho + aguardar review
