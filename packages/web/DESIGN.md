# 🎨 Digimon Digital World - Frontend

Frontend moderno e futurístico para explorar o universo Digimon, construído com React, TypeScript, Vite e Tailwind CSS.

## ✨ Design Pattern

### Glassmorphism (Efeito de Vidro Fosco)
O design utiliza extensivamente o efeito glassmorphism para criar uma interface moderna e futurística:

- **Glass Cards**: Componentes com fundo semi-transparente e blur
- **Backdrop Blur**: Efeito de desfoque de fundo para profundidade
- **Bordas Sutis**: Bordas translúcidas para delimitar elementos
- **Sombras Neon**: Efeitos de brilho em hover para interatividade

### Paleta de Cores
- **Primary**: Tons de azul (#0ea5e9) - Representa tecnologia digital
- **Secondary**: Tons de roxo (#a855f7) - Adiciona contraste futurístico
- **Background**: Gradientes escuros de slate - Base para glassmorphism
- **Accent**: Efeitos neon e gradientes vibrantes

### Componentes Reutilizáveis

#### UI Components (`components/common/`)
- **UIComponents.tsx**: Card, Badge, Button, GlassContainer
- **Loading.tsx**: LoadingSpinner, LoadingScreen, LoadingCard
- **ErrorStates.tsx**: ErrorMessage, ErrorScreen, EmptyState
- **SearchAndFilter.tsx**: SearchBar, FilterBar, SortBar

#### Feature Components (`components/digimon/`)
- **DigimonCard.tsx**: Card de Digimon com glassmorphism
- **DigimonGrid.tsx**: Grid responsivo com animações escalonadas

### Animações
Todas as animações seguem princípios de design moderno:

- **Fade In**: Entrada suave de elementos
- **Slide Up/Down**: Movimentos verticais elegantes
- **Scale In**: Crescimento com bounce sutil
- **Float**: Animação flutuante infinita
- **Shake**: Feedback de erro
- **Gradient**: Animação de gradiente de fundo

### Navegação Intuitiva

#### Estrutura de Rotas
```
/                    → Home (lista de Digimons)
/login              → Autenticação
/register           → Cadastro
/digimon/:id        → Detalhes do Digimon
```

#### Features de Navegação
- **Busca em Tempo Real**: Filtragem instantânea por nome, nível, tipo, atributo
- **Filtros Visuais**: Badges interativos para filtrar por nível
- **Ordenação**: Múltiplos critérios de ordenação
- **Breadcrumbs**: Botão de voltar com animação
- **Loading States**: Feedback visual durante carregamentos
- **Error Handling**: Telas de erro amigáveis com opção de retry

### Responsividade
Design mobile-first com breakpoints:

- **Mobile**: < 640px (1 coluna)
- **Tablet**: 640px - 1024px (2-3 colunas)
- **Desktop**: > 1024px (3-4 colunas)
- **Wide**: > 1536px (4-5 colunas)

## 🚀 Tecnologias

- **React 19** - Biblioteca UI
- **TypeScript** - Type safety
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS** - Utility-first CSS
- **React Router** - Roteamento
- **React Query** - State management e cache
- **Axios** - HTTP client
- **React Hook Form** - Formulários
- **Zod** - Validação de schemas

## 📦 Instalação

```bash
# Instalar dependências
pnpm install

# Configurar variáveis de ambiente
cp .env.example .env

# Editar .env com a URL da API
VITE_API_URL=http://localhost:3333
```

## 🏃‍♂️ Executar

```bash
# Modo desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview da build
pnpm preview

# Lint
pnpm lint
```

## 🎯 Estrutura de Pastas

```
src/
├── components/          # Componentes reutilizáveis
│   ├── common/         # Componentes UI genéricos
│   ├── digimon/        # Componentes específicos de Digimon
│   └── layout/         # Componentes de layout
├── contexts/           # React Context providers
├── hooks/              # Custom hooks
├── pages/              # Páginas da aplicação
│   ├── auth/          # Login e registro
│   ├── home/          # Lista de Digimons
│   └── digimon/       # Detalhes do Digimon
├── services/          # API services
├── types/             # TypeScript types
├── utils/             # Funções utilitárias
└── styles/            # Estilos globais
```

## 🎨 Sistema de Design

### Glass Cards
```tsx
<div className="glass-card rounded-3xl p-6">
  {/* Conteúdo com efeito vidro fosco */}
</div>
```

### Badges
```tsx
<Badge variant="primary" size="md">
  Nível
</Badge>
```

### Buttons
```tsx
<Button variant="primary" size="lg" loading={isLoading}>
  Salvar
</Button>
```

### Animações
```tsx
<div className="animate-fade-in">
  {/* Conteúdo com fade in */}
</div>
```

## 🔐 Autenticação

A aplicação utiliza JWT para autenticação:

1. Login/Registro → Recebe token JWT
2. Token salvo em localStorage
3. Interceptor Axios adiciona token em requisições
4. Refresh automático quando token expira
5. Redirect para login se refresh falhar

## 📱 Features da Interface

### Home
- Grid responsivo de Digimons
- Busca em tempo real
- Filtros por nível
- Ordenação múltipla
- Loading states animados
- Empty states informativos

### Detalhes do Digimon
- Imagem destacada com decorações
- Informações completas
- Badges de nível/tipo/atributo
- Seção de evoluções
- Navegação entre Digimons relacionados
- Animações suaves

### Autenticação
- Formulários validados
- Feedback de erro
- Loading states
- Redirecionamento automático

## 🎭 Acessibilidade

- Navegação por teclado
- Labels semânticos
- Contraste adequado (WCAG AA)
- Focus states visíveis
- Alt text em imagens
- Feedback visual de ações

## 🌐 Browser Support

- Chrome/Edge (últimas 2 versões)
- Firefox (últimas 2 versões)
- Safari (últimas 2 versões)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 Licença

MIT
