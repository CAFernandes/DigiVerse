# 🎨 DigiVerse - Frontend Web

> Interface moderna com design glassmorphism para explorar o universo Digimon

[![React](https://img.shields.io/badge/React-19-61dafb.svg?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1-646CFF.svg?logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1-38B2AC.svg?logo=tailwind-css)](https://tailwindcss.com/)

## 📖 Índice

- [Sobre](#sobre)
- [Características](#características)
- [Stack Tecnológica](#stack-tecnológica)
- [Começando](#começando)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Design System](#design-system)
- [Desenvolvimento](#desenvolvimento)
- [Build e Deploy](#build-e-deploy)

## 🎯 Sobre

Frontend web do **DigiVerse**, uma aplicação moderna construída com React 19 e design glassmorphism para explorar o universo Digimon de forma interativa e visualmente atraente.

## ✨ Características

### Design & UX
- 🎭 **Glassmorphism**: Efeitos de vidro fosco com backdrop-blur
- 🌈 **Neon Effects**: Sombras e bordas neon em elementos interativos
- 📱 **Totalmente Responsivo**: Mobile-first design
- 🎨 **Design System**: Tokens customizados com TailwindCSS
- ✨ **Animações Suaves**: Transições e micro-interações

### Funcionalidades
- 🔍 **Busca em Tempo Real**: Pesquisa instantânea com debounce
- 🎯 **Filtros Compactos**: Sistema de filtros inline que economiza 75% de espaço
- 📊 **Ordenação Avançada**: Múltiplos critérios de ordenação
- 🎴 **Cartões Interativos**: Hover effects e detalhes expandíveis
- 🔐 **Autenticação**: Login/Register com proteção de rotas

### Performance
- ⚡ **TanStack Query**: Cache inteligente e gerenciamento de estado do servidor
- 🚀 **Code Splitting**: Carregamento lazy de rotas
- 📦 **Build Otimizado**: Vite com tree-shaking e minificação
- 🎯 **Portal API**: Dropdowns renderizados fora da hierarquia DOM (z-index absoluto)

## 🛠️ Stack Tecnológica

- **Framework**: React 19.1
- **Build Tool**: Vite 7.1
- **Linguagem**: TypeScript 5.9
- **Styling**: TailwindCSS 4.1
- **State Management**: TanStack Query 5.90
- **Routing**: React Router 7.9
- **Forms**: React Hook Form 7.65 + Zod 4.1
- **HTTP Client**: Axios 1.12
- **SEO**: React Helmet Async 2.0

## 🚀 Começando

### Pré-requisitos

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- Backend DigiVerse rodando (veja `/packages/backend`)

### Instalação

1. Instale as dependências:
```bash
pnpm install
```

2. Configure as variáveis de ambiente (opcional):
```bash
cp .env.example .env
# Edite .env se necessário
```

3. Inicie o servidor de desenvolvimento:
```bash
pnpm dev
```

🎉 A aplicação estará disponível em `http://localhost:5173`

## 📁 Estrutura do Projeto

```
packages/web/
├── public/              # Arquivos estáticos
├── src/
│   ├── assets/         # Imagens, ícones, etc.
│   ├── components/     # Componentes React
│   │   ├── common/    # Componentes reutilizáveis
│   │   └── layout/    # Layouts (Header, Footer, etc.)
│   ├── contexts/       # Contextos React (Auth, Theme, etc.)
│   ├── hooks/          # Custom hooks
│   ├── pages/          # Páginas/Rotas
│   │   ├── auth/      # Login, Register
│   │   ├── digimon/   # Lista, Detalhes
│   │   └── home/      # Home page
│   ├── services/       # API client, serviços
│   ├── styles/         # CSS global, tokens
│   ├── types/          # TypeScript types/interfaces
│   ├── utils/          # Funções utilitárias
│   ├── App.tsx         # Componente raiz
│   └── main.tsx        # Entry point
├── index.html          # HTML template
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

## 🎨 Design System

### Glassmorphism

```css
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Z-Index Hierarchy

- **Cards**: 0
- **Header**: 50
- **Dropdown Overlay**: 9998
- **Dropdown Menu**: 9999

Veja [Z_INDEX_GUIDE.md](./Z_INDEX_GUIDE.md) para detalhes completos.

### Color Tokens

- **Primary**: `#3b82f6` (Blue)
- **Secondary**: `#8b5cf6` (Purple)
- **Background**: `#0f172a` (Slate 900)

## 🔧 Desenvolvimento

### Scripts Disponíveis

```bash
pnpm dev        # Servidor de desenvolvimento (hot reload)
pnpm build      # Build para produção
pnpm preview    # Preview do build de produção
pnpm lint       # Lint com ESLint
```

### Adicionando um Novo Componente

1. Crie o arquivo em `src/components/common/ComponentName.tsx`
2. Exporte o componente
3. Use TailwindCSS para estilização
4. Siga os padrões de glassmorphism

Exemplo:
```tsx
interface ComponentProps {
  title: string;
}

export function Component({ title }: ComponentProps) {
  return (
    <div className="glass-card p-4 rounded-xl">
      <h2 className="text-glow">{title}</h2>
    </div>
  );
}
```

## 🚀 Build e Deploy

### Build de Produção

```bash
pnpm build
```

O build será gerado em `dist/` com:
- ✅ Minificação de JS/CSS
- ✅ Tree-shaking
- ✅ Code splitting
- ✅ Asset optimization

### Deploy com Docker

O projeto inclui suporte completo ao Docker:

```bash
# Build da imagem
docker build -t digiverse-web .

# Executar container
docker run -p 80:80 digiverse-web
```

Veja [../../docs/DOCKER_DEPLOY.md](../../docs/DOCKER_DEPLOY.md) para instruções completas.

### Deploy em Produção

A aplicação pode ser hospedada em:
- **Vercel** (recomendado para React)
- **Netlify**
- **AWS S3 + CloudFront**
- **Nginx** (via Docker)

## 📝 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

**Caio Alberto Fernandes**
- Email: caiofernandes.dev@gmail.com
- GitHub: [@CAFernandes](https://github.com/CAFernandes)

---

<p align="center">
  Feito com ❤️ e ☕
</p>
