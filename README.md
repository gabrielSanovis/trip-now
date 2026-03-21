# TripNow

Aplicativo de geração de itinerários de viagem personalizados com base na geolocalização do usuário. Desenvolvido com **React Native + Expo**, compatível com **iOS, Android e Web**.

---

## Sumário

- [Visão Geral](#visão-geral)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e Execução](#instalação-e-execução)
- [Arquitetura](#arquitetura)
  - [Feature-Sliced Design (FSD)](#feature-sliced-design-fsd)
  - [Clean Architecture na Camada de API](#clean-architecture-na-camada-de-api)
  - [Container / View Pattern](#container--view-pattern)
- [Design System](#design-system)
- [Contrato da API](#contrato-da-api)
- [Tratamento de Erros](#tratamento-de-erros)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Fluxo Principal](#fluxo-principal)
- [Convenções de Nomenclatura](#convenções-de-nomenclatura)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Autenticação](#autenticação)

---

## Visão Geral

O usuário abre o app e encontra um único botão: **"Gerar Itinerário"**. Ao tocá-lo:

1. O app solicita permissão de geolocalização.
2. As coordenadas (`lat`, `lng`) são enviadas ao backend via `POST /api/itinerary`.
3. O backend aciona uma IA e retorna um itinerário completo com lugares, dicas e informações de viagem.
4. O app exibe o itinerário em uma tela detalhada com scroll.

---

## Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| [Expo](https://expo.dev) | SDK 55 | Plataforma base (iOS, Android, Web) |
| [React Native](https://reactnative.dev) | 0.83 | Framework UI |
| [TypeScript](https://typescriptlang.org) | — | Tipagem estática |
| [React Navigation](https://reactnavigation.org) | v7 | Roteamento nativo |
| [TanStack Query](https://tanstack.com/query) | v5 | Gerenciamento de estado assíncrono |
| [expo-location](https://docs.expo.dev/sdk/location/) | — | Geolocalização |
| [expo-constants](https://docs.expo.dev/sdk/constants/) | — | Variáveis de ambiente via `app.json` |
| [react-native-web](https://necolas.github.io/react-native-web/) | — | Suporte a Web |

---

## Pré-requisitos

- Node.js >= 18
- npm >= 9
- [Expo Go](https://expo.dev/go) no dispositivo físico (opcional)
- Backend rodando em `http://localhost:3000` (ver [Contrato da API](#contrato-da-api))

---

## Instalação e Execução

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/trip-now.git
cd trip-now

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start

# Plataformas específicas
npm run android   # Android (emulador ou dispositivo)
npm run ios       # iOS (apenas macOS)
npm run web       # Navegador (http://localhost:8081)
```

Escaneie o QR Code com o app **Expo Go** para testar no dispositivo físico.

---

## Arquitetura

### Feature-Sliced Design (FSD)

O projeto segue o padrão [Feature-Sliced Design](https://feature-sliced.design/docs/get-started/overview), organizado em camadas com responsabilidades bem definidas. A camada `processes` está depreciada e **não é utilizada**.

```
src/
├── app/        # Ponto de entrada, providers globais, roteamento
├── pages/      # Telas completas — compõem widgets e features
├── widgets/    # Blocos autocontidos de UI que entregam um caso de uso completo
├── features/   # Ações que agregam valor ao usuário (ex: gerar itinerário)
├── entities/   # Entidades de negócio (itinerary, location) com modelos e APIs
└── shared/     # Código reutilizável e desacoplado (ui, theme, hooks, api client)
```

**Regra de dependência:** camadas superiores podem importar das inferiores, nunca o contrário.

```
app → pages → widgets → features → entities → shared
```

---

### Clean Architecture na Camada de API

Cada entidade que consome uma API segue três responsabilidades separadas:

```
API Layer       → apenas chamadas HTTP (fetch, parâmetros, headers)
Transform Layer → converte DTO (formato do backend) → Domain Model (formato da app)
Service Layer   → orquestra API + transform + lógica de negócio
```

> A aplicação **nunca consome DTOs diretamente**. Apenas modelos de domínio transitam entre as camadas.

```
itinerary.api.ts  → POST /api/itinerary com { lat, lng }  →  ItineraryDto (raw)
transform.ts      → ItineraryDto  →  Itinerary (domain model)
service           → chama api → recebe domain model → entrega para a feature
```

---

### Container / View Pattern

Todo componente com lógica é dividido em dois arquivos:

| Arquivo | Responsabilidade |
|---|---|
| `*.container.tsx` | Estado, efeitos, chamadas de serviço, callbacks |
| `*.view.tsx` | Apenas renderização — recebe tudo via `props` |

```tsx
// Container — lógica aqui
const GenerateItineraryContainer = () => {
  const { status, itinerary, error, handleGenerate } = useGenerateItinerary();

  return (
    <GenerateItineraryView
      status={status}
      error={error}
      onGenerate={handleGenerate}
    />
  );
};

// View — sem lógica, apenas renderização
const GenerateItineraryView = ({ status, error, onGenerate }) => (
  <Button label="Gerar Itinerário" onPress={onGenerate} loading={status === 'generating'} />
);
```

---

## Design System

Localizado em `src/shared/theme/`, com suporte a troca dinâmica de tema (light / dark / system).

### Tokens disponíveis

| Token | Localização |
|---|---|
| Cores | `tokens/colors.ts` → `palette` |
| Tipografia | `tokens/typography.ts` → `fontSize`, `fontWeight` |
| Espaçamentos | `tokens/spacing.ts` → escala de 4pt |
| Bordas | `tokens/borders.ts` → `borderRadius`, `borderWidth` |
| Sombras | `tokens/shadows.ts` → compatível iOS/Android |

### Paleta TripNow

| Cor | Hex | Uso |
|---|---|---|
| Sky 500 | `#0EA5E9` | Primária (botões, links) |
| Amber 500 | `#F59E0B` | Acento / destaque |
| Emerald 500 | `#10B981` | Sucesso |
| Red 500 | `#EF4444` | Erro |
| Gray 900 | `#0F172A` | Texto principal (dark bg) |

### Usando o tema em componentes

```tsx
import { useTheme } from '@shared/hooks/use-theme';

const MyComponent = () => {
  const { theme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.textPrimary, fontSize: theme.typography.fontSize.lg }}>
        TripNow
      </Text>
    </View>
  );
};
```

### Alternando o tema

```tsx
const { setMode } = useTheme();

setMode('dark');   // força dark
setMode('light');  // força light
setMode('system'); // segue o sistema operacional (padrão)
```

---

## Contrato da API

**Base URL:** `http://localhost:3000` (configurável via `app.json` → `extra.API_BASE_URL`)

### `POST /api/itinerary` — Gerar Itinerário

**Request body:**
```json
{
  "lat": -23.5505,
  "lng": -46.6333
}
```

**Response de sucesso (`200`):**
```json
{
  "status": "success",
  "data": {
    "destination": "São Paulo, Brasil",
    "bestTimeToVisit": "Outono (março a junho)",
    "estimatedDuration": "5 dias",
    "places": [
      {
        "name": "Parque Ibirapuera",
        "description": "...",
        "category": "Park",
        "estimatedVisitTime": "3 horas"
      }
    ],
    "tips": ["Use o metrô para evitar trânsito"],
    "generatedAt": "2026-03-17T00:00:00.000Z"
  }
}
```

**Categorias disponíveis para `places[].category`:**

`Museum` · `Park` · `Restaurant` · `Monument` · `Beach` · `Market` · `Religious Site` · `Entertainment` · `Nature`

### `GET /health` — Health Check

```json
{ "status": "ok", "timestamp": "2026-03-17T00:00:00.000Z" }
```

Disponível via `healthApi.check()` em `src/shared/api/health.api.ts`.

---

## Tratamento de Erros

A feature `generate-itinerary` trata todos os erros com mensagens contextualizadas em português:

| Código HTTP | Causa | Mensagem exibida ao usuário |
|---|---|---|
| `429` | Rate limit (10 req/min por IP) | "Você atingiu o limite de requisições. Aguarde 1 minuto e tente novamente." |
| `502` | Falha na comunicação com a IA | "O serviço de IA está temporariamente indisponível. Tente novamente em instantes." |
| `408` | Timeout (> 15s) | "A requisição demorou muito. Verifique sua conexão e tente novamente." |
| Outros | Erro inesperado | Mensagem de erro retornada pela API |
| Localização negada | Permissão não concedida | "Permissão de localização negada. Habilite nas configurações do dispositivo." |
| Erro de hardware | GPS/sensor indisponível | "Não foi possível acessar a localização. Tente novamente." |

O timeout de requisições é de **15 segundos** para acomodar o tempo de resposta da IA (3–10s).

---

## Estrutura de Pastas

```
trip-now/
├── App.tsx                                  # Entry point → src/app
├── app.json                                 # Config Expo (permissões, env)
├── babel.config.js                          # Aliases de path (@app, @shared, etc.)
├── tsconfig.json                            # Aliases TypeScript
└── src/
    ├── app/
    │   ├── index.tsx                        # Componente raiz
    │   ├── providers/
    │   │   ├── index.tsx                    # AppProviders (SafeArea + Theme + Query)
    │   │   └── query-provider.tsx
    │   └── router/
    │       └── index.tsx                    # Stack Navigator (Home → Itinerary)
    │
    ├── pages/
    │   ├── home/
    │   │   └── ui/
    │   │       ├── home-page.view.tsx       # Hero + slot de CTA
    │   │       └── home-page.container.tsx  # Navegação após geração
    │   └── itinerary/
    │       └── ui/
    │           ├── itinerary-page.view.tsx  # Header + widget
    │           └── itinerary-page.container.tsx
    │
    ├── widgets/
    │   └── itinerary-widget/
    │       └── ui/
    │           ├── itinerary-widget.view.tsx     # PlaceCard, TipsSection
    │           └── itinerary-widget.container.tsx
    │
    ├── features/
    │   └── generate-itinerary/
    │       ├── hooks/
    │       │   └── use-generate-itinerary.ts    # Estado + tratamento de erros
    │       ├── services/
    │       │   └── generate-itinerary.service.ts
    │       └── ui/
    │           ├── generate-itinerary.view.tsx
    │           └── generate-itinerary.container.tsx
    │
    ├── entities/
    │   ├── itinerary/
    │   │   ├── api/
    │   │   │   └── itinerary.api.ts         # POST /api/itinerary
    │   │   ├── model/
    │   │   │   ├── types.ts                 # Itinerary, ItineraryPlace, PlaceCategory
    │   │   │   └── transform.ts             # ItineraryDto → Itinerary
    │   │   └── index.ts
    │   └── location/
    │       ├── hooks/
    │       │   └── use-location.ts          # expo-location + permissões + error handling
    │       ├── model/
    │       │   └── types.ts                 # Coordinates, UserLocation
    │       └── index.ts
    │
    └── shared/
        ├── api/
        │   ├── client.ts                    # Fetch wrapper com timeout (15s)
        │   ├── health.api.ts                # GET /health
        │   └── types.ts                     # ApiError, ApiSuccessResponseDto
        ├── config/
        │   └── env.ts                       # Variáveis de ambiente
        ├── hooks/
        │   └── use-theme.ts
        ├── theme/
        │   ├── types.ts                     # Interface Theme
        │   ├── theme-context.tsx            # ThemeProvider
        │   ├── themes/
        │   │   ├── light.ts
        │   │   └── dark.ts
        │   ├── tokens/
        │   │   ├── colors.ts
        │   │   ├── typography.ts
        │   │   ├── spacing.ts
        │   │   ├── borders.ts
        │   │   └── shadows.ts
        │   └── index.ts
        └── ui/
            ├── button/                      # Button (4 variantes, 3 tamanhos)
            ├── card/                        # Card
            ├── loader/                      # Loader com mensagem
            └── typography/                  # AppText (h1 → caption)
```

---

## Fluxo Principal

```
[Usuário abre o app]
        │
        ▼
[HomePageContainer]
        │ renderiza
        ▼
[HomePageView] ──── slot de CTA ────▶ [GenerateItineraryContainer]
                                                  │
                                        toca "Gerar Itinerário"
                                                  │
                                       [useGenerateItinerary hook]
                                                  │
                                     ┌────────────┴────────────┐
                                     │                         │
                              [useLocation]       [generateItineraryService]
                                     │                         │
                              [expo-location]        [itineraryApi.generate]
                             + error handling        POST /api/itinerary
                                                              │
                                                    [transformItinerary]
                                                     ItineraryDto → Itinerary
                                                              │
                                               [navigate → ItineraryPage]
                                                              │
                                               [ItineraryWidgetContainer]
                                                              │
                                               [ItineraryWidgetView]
                                           PlaceCard × N + TipsSection
```

---

## Convenções de Nomenclatura

| Tipo | Convenção | Exemplo |
|---|---|---|
| Pastas e arquivos | kebab-case | `generate-itinerary/`, `use-theme.ts` |
| Funções e variáveis | camelCase | `handleGenerate`, `buildSizeStyles` |
| Componentes React | PascalCase | `ItineraryWidgetView`, `AppText` |
| Tipos e interfaces | PascalCase | `Itinerary`, `PlaceCategory` |
| Hooks | camelCase com prefixo `use` | `useGenerateItinerary` |
| Services | sufixo `.service.ts` | `generate-itinerary.service.ts` |
| Funções auxiliares de estilo | prefixo `build` | `buildSizeStyles`, `buildVariantContainerStyles` |

---

## Variáveis de Ambiente

Configuradas em `app.json` no campo `expo.extra`:

```json
{
  "expo": {
    "extra": {
      "API_BASE_URL": "http://localhost:3000"
    }
  }
}
```

Acessadas via `src/shared/config/env.ts`:

```ts
import { ENV } from '@shared/config/env';

ENV.API_BASE_URL        // URL base da API  (padrão: http://localhost:3000)
ENV.REQUEST_TIMEOUT_MS  // Timeout das requisições (padrão: 15 000ms)
```

Para produção, basta alterar `API_BASE_URL` no `app.json` — nenhum outro arquivo precisa ser modificado.

---

## Autenticação

Fluxo de autenticação simples com **Login** e **Registro**.

### Como funciona

1. O usuário cria conta em **Registro** (`/api/auth/register`) ou faz login (`/api/auth/login`).
2. O backend retorna `token` + `user`.
3. O app salva o token com `expo-secure-store` (web usa `localStorage`).
4. O token é enviado no header `Authorization: Bearer <token>` para rotas protegidas (ex.: `POST /api/itinerary`).

### Logout

O botão **Sair** na Home remove o token do armazenamento e volta para o Auth stack.

### Requisitos

- Backend rodando com autenticação habilitada.
- `API_BASE_URL` apontando para o backend correto.

---

## Visão Geral

O usuário abre o app e encontra um único botão: **"Gerar Itinerário"**. Ao tocá-lo:

1. O app solicita permissão de geolocalização.
2. As coordenadas são enviadas ao backend.
3. O backend retorna um itinerário completo com atividades, horários e categorias.
4. O app exibe o itinerário em uma tela detalhada.

---

## Tecnologias

| Tecnologia | Uso |
|---|---|
| [Expo SDK 55](https://expo.dev) | Plataforma base (iOS, Android, Web) |
| [React Native 0.83](https://reactnative.dev) | Framework UI |
| [TypeScript](https://typescriptlang.org) | Tipagem estática |
| [React Navigation v7](https://reactnavigation.org) | Roteamento nativo |
| [TanStack Query v5](https://tanstack.com/query) | Gerenciamento de estado assíncrono |
| [expo-location](https://docs.expo.dev/sdk/location/) | Geolocalização |
| [expo-constants](https://docs.expo.dev/sdk/constants/) | Variáveis de ambiente via `app.json` |

---

## Pré-requisitos

- Node.js >= 18
- npm >= 9 ou Yarn
- [Expo CLI](https://docs.expo.dev/get-started/installation/) ou [Expo Go](https://expo.dev/go) no dispositivo

---

## Instalação e Execução

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/trip-now.git
cd trip-now

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start

# Plataformas específicas
npm run android   # Android (emulador ou dispositivo)
npm run ios       # iOS (apenas macOS)
npm run web       # Navegador
```

Escaneie o QR Code com o app **Expo Go** para testar no dispositivo físico.

---

## Arquitetura

### Feature-Sliced Design (FSD)

O projeto segue o padrão [Feature-Sliced Design](https://feature-sliced.design/docs/get-started/overview), organizado em camadas com responsabilidades bem definidas. A camada `processes` está depreciada e **não é utilizada**.

```
src/
├── app/        # Ponto de entrada, providers globais, roteamento
├── pages/      # Telas completas — compõem widgets e features
├── widgets/    # Blocos autocontidos de UI que entregam um caso de uso completo
├── features/   # Ações que agregam valor ao usuário (ex: gerar itinerário)
├── entities/   # Entidades de negócio (itinerary, location) com modelos e APIs
└── shared/     # Código reutilizável e desacoplado (ui, theme, hooks, api client)
```

**Regra de dependência:** camadas superiores podem importar das inferiores, mas nunca o contrário.

```
app → pages → widgets → features → entities → shared
```

---

### Clean Architecture na Camada de API

Cada entidade que consome uma API segue três responsabilidades separadas:

```
API Layer       → apenas chamadas HTTP (fetch, parâmetros, headers)
Transform Layer → converte DTO (formato do backend) → Domain Model (formato da app)
Service Layer   → orquestra API + transform + lógica de negócio
```

> A aplicação **nunca consome DTOs diretamente**. Apenas modelos de domínio transitam entre as camadas.

Exemplo no itinerário:

```
itinerary.api.ts   → chama POST /itineraries/generate, retorna ItineraryDto
transform.ts       → transforma ItineraryDto → Itinerary (domain model)
(service)          → chama api → recebe domain model → entrega para a feature
```

---

### Container / View Pattern

Todo componente com lógica é dividido em dois arquivos:

| Arquivo | Responsabilidade |
|---|---|
| `*.container.tsx` | Estado, efeitos, chamadas de serviço, callbacks |
| `*.view.tsx` | Apenas renderização — recebe tudo via `props` |

```tsx
// Container — lógica aqui
const GenerateItineraryContainer = () => {
  const { status, itinerary, error, handleGenerate } = useGenerateItinerary();

  return (
    <GenerateItineraryView
      status={status}
      error={error}
      onGenerate={handleGenerate}
    />
  );
};

// View — sem lógica, apenas renderização
const GenerateItineraryView = ({ status, error, onGenerate }) => (
  <Button label="Gerar Itinerário" onPress={onGenerate} loading={status === 'generating'} />
);
```

---

## Design System

Localizado em `src/shared/theme/`, com suporte a troca dinâmica de tema (light / dark / system).

### Tokens disponíveis

| Token | Localização |
|---|---|
| Cores | `tokens/colors.ts` → `palette` |
| Tipografia | `tokens/typography.ts` → `fontSize`, `fontWeight` |
| Espaçamentos | `tokens/spacing.ts` → escala de 4pt |
| Bordas | `tokens/borders.ts` → `borderRadius`, `borderWidth` |
| Sombras | `tokens/shadows.ts` → compatível iOS/Android |

### Paleta TripNow

| Cor | Hex | Uso |
|---|---|---|
| Sky 500 | `#0EA5E9` | Primária (botões, links) |
| Amber 500 | `#F59E0B` | Acento / destaque |
| Emerald 500 | `#10B981` | Sucesso |
| Red 500 | `#EF4444` | Erro |
| Gray 900 | `#0F172A` | Texto principal (dark bg) |

### Usando o tema em componentes

```tsx
import { useTheme } from '@shared/hooks/use-theme';

const MyComponent = () => {
  const { theme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.textPrimary, fontSize: theme.typography.fontSize.lg }}>
        TripNow
      </Text>
    </View>
  );
};
```

### Alternando o tema

```tsx
const { setMode } = useTheme();

setMode('dark');   // força dark
setMode('light');  // força light
setMode('system'); // segue o sistema (padrão)
```

---

## Estrutura de Pastas

```
trip-now/
├── App.tsx                                  # Entry point → src/app
├── app.json                                 # Config Expo (permissões, env)
├── babel.config.js                          # Aliases de path
├── tsconfig.json                            # Aliases TypeScript
└── src/
    ├── app/
    │   ├── index.tsx                        # Componente raiz
    │   ├── providers/
    │   │   ├── index.tsx                    # AppProviders (SafeArea + Theme + Query)
    │   │   └── query-provider.tsx
    │   └── router/
    │       └── index.tsx                    # Stack Navigator
    │
    ├── pages/
    │   ├── home/
    │   │   └── ui/
    │   │       ├── home-page.view.tsx
    │   │       └── home-page.container.tsx
    │   └── itinerary/
    │       └── ui/
    │           ├── itinerary-page.view.tsx
    │           └── itinerary-page.container.tsx
    │
    ├── widgets/
    │   └── itinerary-widget/
    │       └── ui/
    │           ├── itinerary-widget.view.tsx
    │           └── itinerary-widget.container.tsx
    │
    ├── features/
    │   └── generate-itinerary/
    │       ├── hooks/
    │       │   └── use-generate-itinerary.ts
    │       ├── services/
    │       │   └── generate-itinerary.service.ts
    │       └── ui/
    │           ├── generate-itinerary.view.tsx
    │           └── generate-itinerary.container.tsx
    │
    ├── entities/
    │   ├── itinerary/
    │   │   ├── api/
    │   │   │   └── itinerary.api.ts         # HTTP calls only
    │   │   ├── model/
    │   │   │   ├── types.ts                 # Domain model
    │   │   │   └── transform.ts             # DTO → Domain
    │   │   └── index.ts
    │   └── location/
    │       ├── hooks/
    │       │   └── use-location.ts          # expo-location + permissões
    │       ├── model/
    │       │   └── types.ts
    │       └── index.ts
    │
    └── shared/
        ├── api/
        │   ├── client.ts                    # Fetch wrapper com timeout
        │   └── types.ts                     # ApiError, ApiResponseDto
        ├── config/
        │   └── env.ts                       # Variáveis de ambiente
        ├── hooks/
        │   └── use-theme.ts
        ├── theme/
        │   ├── types.ts                     # Interface Theme
        │   ├── theme-context.tsx            # ThemeProvider
        │   ├── themes/
        │   │   ├── light.ts
        │   │   └── dark.ts
        │   ├── tokens/
        │   │   ├── colors.ts
        │   │   ├── typography.ts
        │   │   ├── spacing.ts
        │   │   ├── borders.ts
        │   │   └── shadows.ts
        │   └── index.ts
        └── ui/
            ├── button/                      # Button (4 variantes, 3 tamanhos)
            ├── card/                        # Card
            ├── loader/                      # Loader com mensagem
            └── typography/                  # AppText (h1 → caption)
```

---

## Fluxo Principal

```
[Usuário abre o app]
        │
        ▼
[HomePageContainer]
        │ renderiza
        ▼
[HomePageView] ──── slot para feature ────▶ [GenerateItineraryContainer]
                                                      │
                                                      │ toca o botão
                                                      ▼
                                          [useGenerateItinerary hook]
                                                      │
                                           ┌──────────┴──────────┐
                                           │                     │
                                    [useLocation]    [generateItineraryService]
                                           │                     │
                                    [expo-location]      [itineraryApi.generate]
                                                                 │
                                                         [transformItinerary]
                                                                 │
                                                         Domain Model: Itinerary
                                                                 │
                                                    [navigate → ItineraryPage]
                                                                 │
                                                    [ItineraryWidgetContainer]
                                                                 │
                                                    [ItineraryWidgetView]
                                                    (lista de ActivityCard)
```

---

## Convenções de Nomenclatura

| Tipo | Convenção | Exemplo |
|---|---|---|
| Pastas e arquivos | kebab-case | `generate-itinerary/`, `use-theme.ts` |
| Funções e variáveis | camelCase | `handleGenerate`, `getTrips` |
| Componentes React | PascalCase | `ItineraryWidgetView`, `AppText` |
| Tipos e interfaces | PascalCase | `Itinerary`, `ThemeColors` |
| Hooks | camelCase com prefixo `use` | `useGenerateItinerary` |
| Services | sufixo `.service.ts` | `generate-itinerary.service.ts` |

---

## Variáveis de Ambiente

Configuradas em `app.json` no campo `expo.extra`:

```json
{
  "expo": {
    "extra": {
      "API_BASE_URL": "https://api.tripnow.app/v1"
    }
  }
}
```

Acessadas via `src/shared/config/env.ts`:

```ts
import { ENV } from '@shared/config/env';

ENV.API_BASE_URL       // URL base da API
ENV.REQUEST_TIMEOUT_MS // Timeout das requisições (10s padrão)
```

---

## Integrando o Backend

Quando o backend estiver disponível:

1. **Atualize a URL base** em `app.json` → `extra.API_BASE_URL`

2. **Ajuste o DTO** em [src/entities/itinerary/model/transform.ts](src/entities/itinerary/model/transform.ts) para corresponder ao contrato real da API:

```ts
interface ItineraryActivityDto {
  id: string;
  title: string;
  // adicione/remova campos conforme contrato do backend
}
```

3. **A função `transformItinerary`** garante que o restante da aplicação continue intocado — apenas o transform precisa mudar.

4. Se a API exigir autenticação, adicione o token no `client.ts` em `src/shared/api/client.ts` nos headers padrão.
