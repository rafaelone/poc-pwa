# 📋 Manifest.json - Campos Explicados

## ✅ Manifest Completo e Otimizado

Seu manifest agora tem **TODOS** os campos recomendados pelo PWABuilder!

## 📝 Explicação de Cada Campo

### Campos Básicos (Obrigatórios)

```json
"name": "PWA Apple POC"
```

- Nome completo do app
- Aparece na tela de instalação
- Máximo recomendado: 45 caracteres

```json
"short_name": "PWA POC"
```

- Nome curto para tela inicial
- Usado quando `name` é muito longo
- Máximo recomendado: 12 caracteres

```json
"description": "Proof of concept de PWA para Apple Store"
```

- Descrição do que o app faz
- Aparece em stores e buscas
- Máximo recomendado: 132 caracteres

### Identificação e URLs

```json
"id": "/"
```

- ✅ **Novo!** Identificador único do app
- Previne conflitos se `start_url` mudar
- Browsers usam isso para identificar seu PWA
- Recomendação: sempre use "/"

```json
"start_url": "/"
```

- URL que abre quando o app é lançado
- Geralmente "/" (página inicial)

```json
"scope": "/"
```

- Define quais URLs pertencem ao app
- "/" = todo o domínio
- Previne navegação para fora do app

### Display

```json
"display": "standalone"
```

- Como o app aparece quando instalado
- Opções: `fullscreen`, `standalone`, `minimal-ui`, `browser`
- `standalone` = parece app nativo (sem barra do navegador)

```json
"display_override": ["standalone", "fullscreen", "minimal-ui"]
```

- ✅ **Novo!** Lista de preferências de display
- Browser tenta cada opção na ordem
- Fallback para `display` se nenhuma for suportada
- Permite adaptar para diferentes plataformas

### Cores

```json
"theme_color": "#0070f3"
```

- Cor da barra de status e UI do sistema
- Aparece no Android na barra superior
- No iOS afeta a status bar

```json
"background_color": "#ffffff"
```

- Cor de fundo durante carregamento (splash screen)
- Melhora experiência visual ao abrir

### Orientação

```json
"orientation": "portrait"
```

- Orientação preferida da tela
- Opções: `portrait`, `landscape`, `any`
- `portrait` = vertical (recomendado para maioria dos apps)

### Ícones

```json
"icons": [
  {
    "src": "/icon-192x192.png",
    "sizes": "192x192",
    "type": "image/png",
    "purpose": "any maskable"
  },
  {
    "src": "/icon-512x512.png",
    "sizes": "512x512",
    "type": "image/png",
    "purpose": "any maskable"
  }
]
```

- Array de ícones em diferentes tamanhos
- `purpose: "any maskable"` = funciona em todos os contextos
- Mínimo: 192x192 e 512x512

### Categorização

```json
"categories": ["productivity"]
```

- Categoria do app para stores
- Opções comuns: `business`, `education`, `entertainment`, `finance`, `games`, `health`, `lifestyle`, `music`, `news`, `productivity`, `social`, `sports`, `travel`, `utilities`

### Screenshots (Opcional)

```json
"screenshots": []
```

- ✅ **Novo!** Array vazio (screenshots opcionais)
- Usado para preview em stores
- Recomendação: adicione depois no Xcode
- Formato: objetos com `src`, `sizes`, `type`, `label`

### Aplicativos Relacionados

```json
"prefer_related_applications": false
```

- ✅ **Novo!** Não preferir apps nativos sobre PWA
- `false` = prioriza instalação da PWA
- `true` = sugere instalar app nativo se disponível

```json
"related_applications": []
```

- ✅ **Novo!** Array vazio (sem apps relacionados)
- Lista de apps nativos relacionados (iOS, Android)
- Útil se você tem versão nativa e quer sugeri-la

### Age Rating (Opcional)

```json
// Não adicionado por ser opcional e específico
"iarc_rating_id": "..."
```

- Código de certificação de classificação etária
- Recomendação: não adicionar para POC
- Necessário apenas se quiser rating oficial

## 🎯 Status Atual

| Campo                       | Status | Necessário? |
| --------------------------- | ------ | ----------- |
| name                        | ✅     | Obrigatório |
| short_name                  | ✅     | Obrigatório |
| id                          | ✅     | Recomendado |
| description                 | ✅     | Recomendado |
| start_url                   | ✅     | Obrigatório |
| scope                       | ✅     | Recomendado |
| display                     | ✅     | Obrigatório |
| display_override            | ✅     | Opcional    |
| theme_color                 | ✅     | Recomendado |
| background_color            | ✅     | Recomendado |
| orientation                 | ✅     | Opcional    |
| icons                       | ✅     | Obrigatório |
| categories                  | ✅     | Recomendado |
| screenshots                 | ✅     | Opcional    |
| prefer_related_applications | ✅     | Opcional    |
| related_applications        | ✅     | Opcional    |
| iarc_rating_id              | ⚪     | Opcional    |

## 🚀 PWABuilder Score

Com este manifest, você deve ter:

- ✅ **Manifest**: 100%
- ✅ **Todos os campos recomendados**
- ✅ **Sem warnings importantes**

## 💡 Personalizações Futuras

### Adicionar Screenshots (quando quiser)

```json
"screenshots": [
  {
    "src": "/screenshot-1.png",
    "sizes": "1170x2532",
    "type": "image/png",
    "label": "Tela principal do app"
  }
]
```

### Adicionar App Nativo Relacionado (se tiver)

```json
"related_applications": [
  {
    "platform": "itunes",
    "url": "https://apps.apple.com/app/id123456789"
  }
]
```

### Mudar Cores

```json
"theme_color": "#FF5733",      // Laranja
"background_color": "#000000"  // Preto
```

### Suportar Landscape também

```json
"orientation": "any"
```

## 📚 Referências

- [MDN Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [W3C Manifest Spec](https://www.w3.org/TR/appmanifest/)
- [PWABuilder Manifest Docs](https://docs.pwabuilder.com/)

## ✅ Próximo Passo

Agora você pode:

1. Fazer deploy: `vercel --prod`
2. Testar no PWABuilder: https://www.pwabuilder.com/
3. Gerar pacote iOS
4. Submeter na App Store

Seu manifest está **completo e profissional**! 🎉
