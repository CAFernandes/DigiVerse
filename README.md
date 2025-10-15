# 🦖 Digimon Digitais - Monorepo

> Ecossistema completo para exploração do universo Digimon com API REST moderna e aplicações cliente multiplataforma

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![pnpm](https://img.shields.io/badge/pnpm-10.12.1-orange.svg)](https://pnpm.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)

## 📖 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Arquitetura](#arquitetura)
- [Começando](#começando)
- [Documentação](#documentação)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

## 🎯 Sobre o Projeto

O **Digimon Digitais** é um monorepo que fornece:

- **API REST completa** para dados de Digimon (325+ Digimons, evoluções, tipos, atributos)
- **Aplicação Web** moderna em React + TypeScript
- **Aplicações Mobile** (em desenvolvimento)
- **Infraestrutura Docker** pronta para produção

### ✨ Características Principais

- 🚀 **Performance**: Cache Redis, otimizações de query com Prisma
- 🔒 **Segurança**: JWT com refresh tokens, rate limiting, validação Zod
- 📊 **Observabilidade**: Logs estruturados com Pino, health checks
- 🎨 **Documentação**: Swagger/OpenAPI 3.0 completo
- 🐳 **DevOps**: Docker multi-stage builds, docker-compose
- 🧪 **Qualidade**: Testes unitários e de integração, ESLint, Prettier

## 🏗️ Arquitetura

```
digimon-digitais/
├── packages/
│   ├── backend/          # API REST (Fastify + Prisma + PostgreSQL)
│   ├── web/              # App Web (React + Vite + TailwindCSS)
│   └── mobile/           # Apps Mobile (React Native - em breve)
├── docs/                 # Documentação adicional
├── CODE_OF_CONDUCT.md   # Código de conduta
└── README.md            # Este arquivo
```

### Stack Tecnológica

#### Backend
- **Runtime**: Node.js 18+
- **Framework**: Fastify 5.6
- **ORM**: Prisma 6.17
- **Database**: PostgreSQL 15
- **Cache**: Redis 7
- **Validação**: Zod
- **Testes**: Jest
- **Logs**: Pino

#### Frontend (Web)
- **Framework**: React 18
- **Build**: Vite
- **Linguagem**: TypeScript
- **Styling**: TailwindCSS
- **State**: TanStack Query
- **Routing**: React Router v6

## 🚀 Começando

### Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18.0.0
- [pnpm](https://pnpm.io/) >= 8.0.0
- [Docker](https://www.docker.com/) e Docker Compose (opcional, mas recomendado)

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/CAFernandes/API-REST-Digimon.git
cd API-REST-Digimon
```

2. Instale as dependências:
```bash
pnpm install
```

3. Configure as variáveis de ambiente:
```bash
# Backend
cp packages/backend/.env.example packages/backend/.env
# Edite packages/backend/.env com suas configurações
```

4. Inicie os serviços de infraestrutura (PostgreSQL + Redis):
```bash
pnpm docker:backend:up
```

5. Execute as migrações do banco de dados:
```bash
cd packages/backend
pnpm prisma:migrate
pnpm db:seed  # Popula o banco com dados de exemplo
```

6. Inicie o servidor de desenvolvimento:
```bash
# Backend
pnpm backend:dev

# Web (em outro terminal)
pnpm web:dev
```

🎉 Pronto! A API estará rodando em `http://localhost:3000` e o frontend em `http://localhost:5173`

## 📚 Documentação

### Documentação por Pacote

- **[Backend Documentation](./packages/backend/README.md)** - Guia completo da API
  - Endpoints disponíveis
  - Autenticação e segurança
  - Schemas e validações
  - Deploy e Docker

- **[Web Documentation](./packages/web/README.md)** - Guia do frontend web
  - Estrutura de componentes
  - Gerenciamento de estado
  - Build e deploy

- **[Mobile Documentation](./packages/mobile/README.md)** - Em desenvolvimento

### Documentação Adicional

- **[Swagger/OpenAPI](http://localhost:3000/docs)** - Documentação interativa da API (após iniciar o backend)
- **[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)** - Código de conduta da comunidade
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Guia para contribuidores
- **[ProjectPlan.md](./ProjectPlan.md)** - Roadmap e planejamento do projeto

## 🛠️ Scripts Disponíveis

### Backend

```bash
pnpm backend:dev          # Inicia servidor em modo desenvolvimento
pnpm backend:build        # Build para produção
pnpm backend:start        # Inicia servidor de produção
pnpm backend:test         # Executa testes
pnpm backend:lint         # Verifica código com ESLint
pnpm backend:format       # Formata código com Prettier
```

### Web

```bash
pnpm web:dev             # Inicia dev server
pnpm web:build           # Build para produção
pnpm web:preview         # Preview do build de produção
```

### Docker

```bash
pnpm docker:backend:build # Build da imagem Docker do backend
pnpm docker:backend:up    # Inicia containers (PostgreSQL + Redis + Backend)
pnpm docker:backend:down  # Para containers
pnpm docker:backend:logs  # Visualiza logs
```

### Utilidades

```bash
pnpm lint:all            # Lint em todos os pacotes
pnpm format:all          # Formata todos os pacotes
pnpm test:all            # Testes em todos os pacotes
pnpm clean               # Limpa node_modules e builds
```

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Por favor, leia nosso [Guia de Contribuição](./CONTRIBUTING.md) e o [Código de Conduta](./CODE_OF_CONDUCT.md) antes de enviar um Pull Request.

### Como Contribuir

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Caio Alberto Fernandes**

- Email: caiofernandes.dev@gmail.com
- GitHub: [@CAFernandes](https://github.com/CAFernandes)

## 🙏 Agradecimentos

- Comunidade Digimon
- Todos os contribuidores
- [Fastify Team](https://www.fastify.io/)
- [Prisma Team](https://www.prisma.io/)

---

<p align="center">
  Feito com ❤️ e ☕ por <a href="https://github.com/CAFernandes">Caio Fernandes</a>
</p>
