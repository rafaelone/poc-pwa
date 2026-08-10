# 📱 Guia: Configurar Info.plist no Xcode (PWABuilder)

## 🎯 O Que É o Info.plist?

O `Info.plist` é o arquivo de configuração principal do seu app iOS. Ele define:

- Permissões que o app precisa
- Informações sobre o app (nome, versão, etc.)
- Configurações de comportamento

## ⚠️ Importante: localStorage NÃO Precisa de Permissão

**Você NÃO precisa adicionar nada no Info.plist para usar localStorage!**

Mas adicionar outras configurações é **boa prática** e pode ajudar na aprovação.

---

## 🔧 Como Editar o Info.plist no Xcode

### Método 1: Editor Visual (Recomendado)

1. **Abra o projeto no Xcode**
   - Extraia o `.zip` do PWABuilder
   - Clique duplo no arquivo `.xcworkspace`

2. **Navegue até o Info.plist**
   - No Project Navigator (barra lateral esquerda)
   - Clique em: `App` → `App` → `Info.plist`

3. **Adicionar uma nova entrada**:
   - Clique no `+` ao lado de qualquer linha
   - Selecione a chave desejada (ou digite manualmente)
   - Adicione o valor

### Método 2: Editor de Código (Avançado)

1. **Clique com botão direito** no `Info.plist`
2. Selecione **"Open As" → "Source Code"**
3. Cole as entradas XML diretamente

---

## ✅ O Que VOCÊ DEVE Adicionar (Recomendado)

### 1. **Informações Básicas** ✅ OBRIGATÓRIO

```xml
<!-- Nome do app -->
<key>CFBundleDisplayName</key>
<string>TaskFlow</string>

<!-- Versão -->
<key>CFBundleShortVersionString</key>
<string>1.0.0</string>

<!-- Build number -->
<key>CFBundleVersion</key>
<string>1</string>

<!-- Bundle ID (ÚNICO!) -->
<key>CFBundleIdentifier</key>
<string>com.seunome.taskflow</string>
```

**No Xcode (Editor Visual):**

- Já vem preenchido pelo PWABuilder
- Verifique se `CFBundleIdentifier` é único

---

### 2. **Categoria do App** ✅ RECOMENDADO

```xml
<key>LSApplicationCategoryType</key>
<string>public.app-category.productivity</string>
```

**Como adicionar:**

1. Clique no `+`
2. Digite: `LSApplicationCategoryType`
3. Value: `public.app-category.productivity`

---

### 3. **Copyright** ✅ RECOMENDADO

```xml
<key>NSHumanReadableCopyright</key>
<string>© 2026 TaskFlow. Todos os direitos reservados.</string>
```

**Como adicionar:**

1. Clique no `+`
2. Digite: `Human readable copyright`
3. Value: `© 2026 TaskFlow. Todos os direitos reservados.`

---

## ⚠️ Permissões que VOCÊ NÃO PRECISA

**NÃO adicione estas** (a menos que use os recursos no futuro):

```xml
<!-- ❌ NÃO precisa para TaskFlow -->
<key>NSCameraUsageDescription</key>          <!-- Câmera -->
<key>NSPhotoLibraryUsageDescription</key>    <!-- Fotos -->
<key>NSLocationWhenInUseUsageDescription</key> <!-- Localização -->
<key>NSMicrophoneUsageDescription</key>      <!-- Microfone -->
```

⚠️ **Adicionar permissões não usadas pode causar rejeição pela Apple!**

---

## 🌐 Configuração de Rede

### Para Produção (HTTPS): ✅ DEFAULT

Nada precisa adicionar! PWABuilder já configura HTTPS automaticamente.

### ⚠️ Remover Antes de Submeter:

Se o PWABuilder adicionou isto, **REMOVA antes da App Store**:

```xml
<!-- REMOVER em produção! -->
<key>NSAppTransportSecurity</key>
<dict>
    <key>NSAllowsLocalNetworking</key>
    <true/>
</dict>
```

---

## 📋 Checklist para Info.plist

Antes de submeter, confirme:

- [ ] ✅ `CFBundleDisplayName` = "TaskFlow"
- [ ] ✅ `CFBundleIdentifier` é único (ex: `com.seunome.taskflow`)
- [ ] ✅ `CFBundleShortVersionString` = "1.0.0"
- [ ] ✅ `CFBundleVersion` = "1"
- [ ] ✅ `MinimumOSVersion` = "14.0"
- [ ] ✅ `LSApplicationCategoryType` = produtividade
- [ ] ✅ `NSHumanReadableCopyright` preenchido
- [ ] ❌ SEM permissões não usadas (câmera, localização, etc.)
- [ ] ❌ SEM `NSAllowsLocalNetworking` (produção)

---

## 🚀 Passo a Passo Completo

### 1️⃣ Hospedar a PWA

```bash
npm run build
vercel --prod
# Anote a URL: https://taskflow.vercel.app
```

### 2️⃣ Gerar Package com PWABuilder

1. Acesse: **https://www.pwabuilder.com/**
2. Cole a URL da PWA hospedada
3. Clique em **"Start"** e aguarde análise
4. Aba **"Publish"** → Selecione **"iOS"**
5. Configure:
   - **App Name**: TaskFlow
   - **Bundle ID**: com.seunome.taskflow (único!)
   - **URL**: https://taskflow.vercel.app
6. Clique **"Generate Package"**
7. Baixe o arquivo `.zip`

### 3️⃣ Abrir no Xcode

1. Extraia o `.zip` baixado
2. Clique duplo no arquivo `.xcworkspace`
3. ⚠️ **NÃO** abra o `.xcodeproj`

### 4️⃣ Verificar Info.plist

1. Navegue: `App` → `App` → `Info.plist`
2. Verifique configurações básicas
3. Adicione **categoria** e **copyright**
4. Remova `NSAllowsLocalNetworking` (se existir)

### 5️⃣ Configurar Signing

1. Project → **Signing & Capabilities**
2. **Team**: Selecione sua Apple Developer Account
3. **Bundle ID**: Confirme que é único

### 6️⃣ Testar localStorage

1. Selecione simulador (iPhone 15 Pro)
2. Clique em **Run** (⌘R)
3. **Teste**:
   - Adicione uma tarefa
   - Feche o app (CMD+Shift+H)
   - Reabra o app
   - ✅ Tarefa deve estar lá!

### 7️⃣ Archive e Submit

1. Product → **Archive**
2. **Distribute App** → App Store Connect
3. Upload

---

## 🎯 TL;DR (Resumo Rápido)

**Para o TaskFlow (PWA com localStorage via PWABuilder):**

1. ✅ PWABuilder já configura o Info.plist básico
2. ✅ Adicione **categoria**: `public.app-category.productivity`
3. ✅ Adicione **copyright**
4. ❌ **NÃO** adicione permissões desnecessárias
5. ❌ **REMOVA** `NSAllowsLocalNetworking` (se existir)
6. ✅ **Teste** se localStorage persiste

**localStorage funciona automaticamente! Sem permissões especiais!** 🎉

---

## 📚 Referências

- [PWABuilder iOS Guide](https://docs.pwabuilder.com/#/builder/ios)
- [Apple Info.plist Keys](https://developer.apple.com/library/archive/documentation/General/Reference/InfoPlistKeyReference/)
- [App Store Guidelines](https://developer.apple.com/app-store/review/guidelines/)

---

**Criado em:** 10 de Agosto de 2026  
**Versão:** 1.0  
**App:** TaskFlow  
**Método:** PWABuilder
