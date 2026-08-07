# 🍎 Guia Completo - Submissão na Apple App Store

## Pré-requisitos

### 1. Conta Apple Developer

- Custo: **$99 USD/ano**
- Cadastro: [developer.apple.com/programs](https://developer.apple.com/programs/)
- Tempo de aprovação: 1-2 dias úteis

### 2. Equipamento

- **Mac com macOS** (obrigatório para Xcode)
- **Xcode** instalado (grátis na App Store)
- **iPhone/iPad** para testes (recomendado)

### 3. PWA Hospedada

- ✅ URL pública com HTTPS
- ✅ PWA funcionando corretamente
- ✅ Testada no Safari iOS

## 📱 Passo a Passo Completo

### FASE 1: Preparar Assets (30 minutos)

#### 1.1. Gerar Ícones

```bash
# Use PWABuilder Image Generator
# https://www.pwabuilder.com/imageGenerator

# Você precisa:
✓ 192x192.png
✓ 512x512.png
✓ 1024x1024.png (para App Store, sem alpha/transparência)
```

#### 1.2. Criar Screenshots

Tamanhos obrigatórios:

- **iPhone 6.7"**: 1290 x 2796 pixels
- **iPhone 6.5"**: 1242 x 2688 pixels
- **iPad Pro 12.9"**: 2048 x 2732 pixels (se suportar iPad)

**Dica:** Use o Xcode Simulator para capturar screenshots nos tamanhos corretos.

#### 1.3. Preparar Textos

```
Nome do App: PWA Apple POC (máx 30 caracteres)
Subtítulo: Progressive Web App Demo (máx 30 caracteres)
Descrição: [Máx 4000 caracteres]
Keywords: pwa,progressive,web,app,demo (máx 100 caracteres)
Privacy Policy URL: https://seu-site.com/privacy
Support URL: https://seu-site.com/support
```

### FASE 2: Converter PWA em App iOS (1-2 horas)

#### OPÇÃO A: PWABuilder (Recomendado para POC)

```bash
# 1. Acesse PWABuilder
https://www.pwabuilder.com/

# 2. Cole a URL da sua PWA
https://seu-app.vercel.app

# 3. Clique "Start" e aguarde análise

# 4. Na aba "Publish", selecione "iOS"

# 5. Configure:
- App Name: PWA Apple POC
- Bundle ID: com.seunome.pwaapplepoc
- URL: https://seu-app.vercel.app

# 6. Clique "Generate Package"

# 7. Baixe o arquivo .zip
```

#### OPÇÃO B: Capacitor (Mais Controle)

```bash
# 1. Instalar Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/ios

# 2. Inicializar
npx cap init "PWA Apple POC" com.seunome.pwaapplepoc --web-dir=out

# 3. Build do Next.js para export estático
# Adicione no next.config.ts:
# output: 'export'
npm run build

# 4. Adicionar plataforma iOS
npx cap add ios

# 5. Copiar assets
npx cap copy ios

# 6. Abrir no Xcode
npx cap open ios
```

### FASE 3: Configurar no Xcode (30 minutos)

```bash
# Abrir o projeto
# PWABuilder: Extrair .zip e abrir .xcworkspace
# Capacitor: Já abre automaticamente
```

No Xcode:

1. **Selecionar Team:**
   - Clique no projeto (topo esquerdo)
   - Tab "Signing & Capabilities"
   - Team: Selecione sua conta Apple Developer

2. **Bundle Identifier:**
   - Deve ser único: `com.seunome.pwaapplepoc`
   - Precisa ser o mesmo em App Store Connect

3. **Adicionar Ícones:**
   - Assets.xcassets → AppIcon
   - Arraste o ícone 1024x1024

4. **Versão:**
   - Version: 1.0
   - Build: 1

5. **Deployment Target:**
   - iOS 14.0 ou superior

### FASE 4: Testar no Simulador (15 minutos)

```bash
# 1. No Xcode, selecione um simulador (ex: iPhone 15 Pro)

# 2. Clique em "Play" (⌘R)

# 3. Teste:
✓ App abre
✓ Carrega o conteúdo da PWA
✓ Navegação funciona
✓ Sem crashes
```

### FASE 5: App Store Connect (30 minutos)

#### 5.1. Criar App

```
1. Acesse: https://appstoreconnect.apple.com
2. My Apps → "+" → New App
3. Preencha:
   - Platform: iOS
   - Name: PWA Apple POC
   - Primary Language: Portuguese (Brazil)
   - Bundle ID: com.seunome.pwaapplepoc
   - SKU: pwa-apple-poc-001
   - User Access: Full Access
```

#### 5.2. Preencher Informações

**App Information:**

- Category: Productivity
- Content Rights: (informações do copyright)

**Pricing and Availability:**

- Price: Free
- Availability: Todas as regiões

**App Privacy:**

- Configure conforme dados coletados
- Se não coleta dados: "No, this app does not collect user data"

**Version Information:**

- Screenshots (obrigatório)
- Description
- Keywords
- Support URL
- Privacy Policy URL

### FASE 6: Archive e Upload (1 hora)

#### 6.1. Archive no Xcode

```bash
# 1. Selecione "Any iOS Device (arm64)"
#    (não deixe simulador selecionado)

# 2. Product → Archive (⌘⇧B para build antes)

# 3. Aguarde o build (pode demorar 5-10min na primeira vez)

# 4. Window → Organizer abrirá automaticamente
```

#### 6.2. Upload

```bash
# No Organizer:

# 1. Selecione o archive criado

# 2. Clique "Distribute App"

# 3. Escolha "App Store Connect"

# 4. Next → Upload

# 5. Selecione as opções:
   ✓ Include bitcode: NO
   ✓ Upload symbols: YES
   ✓ Manage Version and Build: YES

# 6. Clique "Upload"

# 7. Aguarde processamento (5-15min)
```

### FASE 7: Submeter para Review (15 minutos)

```
1. Volte para App Store Connect

2. Vá em "App Store" tab → versão 1.0

3. Em "Build", clique "+" e selecione o build enviado

4. Preencha todos os campos obrigatórios marcados com *

5. Export Compliance: Geralmente "No" para PWA simples

6. Advertising Identifier: Geralmente "No"

7. Clique "Submit for Review"
```

## ⏱️ Timeline de Aprovação

- **Upload processando**: 5-15 minutos
- **Waiting for Review**: 1-3 dias
- **In Review**: 1-24 horas
- **Approved**: Imediato (vai para store em até 24h)

## ⚠️ Motivos Comuns de Rejeição

### 1. App é apenas um WebView

**Solução:** Adicione pelo menos UM recurso nativo:

- Notificações push
- Acesso à câmera
- Compartilhamento nativo
- Face ID / Touch ID
- Haptic feedback

### 2. Conteúdo Limitado

**Solução:** Certifique-se que a PWA tem conteúdo suficiente

### 3. Crashes ou Bugs

**Solução:** Teste exaustivamente antes de submeter

### 4. Missing Privacy Policy

**Solução:** Crie uma página de Privacy Policy

### 5. URL não funciona

**Solução:** Certifique-se que a PWA está no ar durante review

## 🔧 Adicionar Recursos Nativos (Opcional)

Para aumentar chances de aprovação, adicione no Capacitor:

```bash
# Camera
npm install @capacitor/camera
npx cap sync

# Push Notifications
npm install @capacitor/push-notifications
npx cap sync

# Share
npm install @capacitor/share
npx cap sync

# Haptics
npm install @capacitor/haptics
npx cap sync
```

## 📊 Checklist Final

Antes de submeter, confirme:

- [ ] Build compila sem erros
- [ ] Testado em simulador
- [ ] Testado em device real (se possível)
- [ ] Ícones todos adicionados
- [ ] Screenshots nos tamanhos corretos
- [ ] Privacy Policy criada e URL funcionando
- [ ] Support URL funcionando
- [ ] PWA hospedada e funcionando
- [ ] Descrição e keywords preenchidos
- [ ] Export Compliance respondido
- [ ] Conta Apple Developer ativa

## 💰 Custos

- **Apple Developer**: $99 USD/ano (obrigatório)
- **Hospedagem PWA**: $0-20/mês (Vercel free é suficiente para POC)
- **Total POC**: ~$99 USD + tempo

## 📚 Recursos Úteis

- [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [App Store Connect Help](https://help.apple.com/app-store-connect/)
- [PWABuilder Docs](https://docs.pwabuilder.com/)
- [Capacitor iOS Docs](https://capacitorjs.com/docs/ios)

## 🎯 Dicas de Ouro

1. **Comece com PWABuilder** - É o jeito mais rápido de testar
2. **Teste muito** - Safari iOS é diferente de Chrome
3. **Screenshots profissionais** - Impressionam na review
4. **Privacy Policy simples** - Pode ser uma página estática
5. **Seja paciente** - Review pode demorar até 3 dias
6. **Responda rápido** - Se rejeitado, corrija e reenvie imediatamente

## 🚨 Troubleshooting

### "No Team Found"

→ Verifique que sua conta Apple Developer está ativa e paga

### "Build Failed"

→ Limpe o build: Product → Clean Build Folder (⌘⇧K)

### "Archive não aparece"

→ Certifique-se de selecionar "Any iOS Device" antes de arquivar

### "Upload falha"

→ Verifique conexão internet e tente novamente
→ Às vezes precisa aguardar alguns minutos

Boa sorte com a submissão! 🚀
