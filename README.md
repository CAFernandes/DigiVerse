
# API REST Digimon(s)
Projeto prático de desenvolvimento de API - REST usando JWT para validar as requisições para a API.

## 🚀 Instalação e Configuração

### Pré-requisitos
- Node.js 18+
- Docker e Docker Compose
- pnpm (recomendado) ou npm

### 1. Clone o repositório
```bash
git clone https://github.com/CaioAFernandes/API-REST-Digimon.git
cd API-REST-Digimon
```

### 2. Instale as dependências
```bash
pnpm install
```

### 3. Configure o ambiente
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=digimon_db

# Server Configuration
PORT=3000
URL_APP=http://localhost

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 4. Configure o banco de dados com Docker
```bash
# Inicie o PostgreSQL
docker-compose up -d postgres

# Aguarde o banco ficar pronto (cerca de 10-15 segundos)
```

### 5. Execute as migrações
```bash
pnpm run knex:migrate
```

### 6. Execute os seeds (dados iniciais)
```bash
pnpm run knex:seed
```

### 7. Inicie o servidor
```bash
# Desenvolvimento
pnpm run dev

# Produção
pnpm run build
pnpm start
```

## 🗄️ Configuração do Banco de Dados

### PostgreSQL (Recomendado)
O projeto agora usa PostgreSQL com Docker para facilitar o desenvolvimento.

#### Usando Docker Compose:
```bash
docker-compose up -d postgres
```

#### Conexão direta (se preferir):
```typescript
const Connection = knex({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  }
})
```

### SQLite3 (Alternativo para desenvolvimento rápido)
```typescript
const Connection = knex({
  client: 'sqlite3',
  connection: {
    filename: './database.sqlite'
  },
  useNullAsDefault: true
})
```

## 📊 Comandos Disponíveis

```bash
# Desenvolvimento
pnpm run dev          # Inicia servidor com hot reload
pnpm run serve        # Inicia servidor em modo produção

# Banco de dados
pnpm run knex:migrate # Executa migrações
pnpm run knex:seed    # Popula banco com dados iniciais
pnpm run knex:rollback # Reverte última migração

# Qualidade de código
pnpm run lint         # Executa ESLint
pnpm run lint:fix     # Corrige problemas de linting
pnpm run format       # Formata código com Prettier

# Testes
pnpm run test         # Executa testes (12 testes: 5 unitários + 7 integração)
pnpm run test:watch   # Executa testes em modo watch
pnpm run test:coverage # Executa testes com cobertura

## 📊 Status dos Testes

✅ **Testes Unitários** (5 testes)
- Model DigimonPrisma: `getAllDigimon()` e `getDigimonByID()`
- Cobertura: Casos de sucesso, erro e edge cases
- Framework: Jest com mocks do Prisma Client

✅ **Testes de Integração** (7 testes)
- Endpoints da API: `/token`, `/digimon`, `/digimon/:id`, `/digimon/search/:name`
- Cobertura: Autenticação JWT, CRUD operations, busca e tratamento de erros
- Framework: Jest com fetch API contra servidor real

📖 **Documentação**: Consulte `tests/README.md` para detalhes completos
```

## 🏗️ Arquitetura

- **Framework**: Fastify (Node.js moderno e performático)
- **ORM**: Knex.js (query builder)
- **Banco**: PostgreSQL
- **Autenticação**: JWT
- **Container**: Docker
- **Gerenciador de pacotes**: pnpm

## 🔧 Desenvolvimento

### Estrutura do Projeto
```
src/
├── controllers/     # Lógica de negócio
├── database/        # Configurações e migrações
├── models/         # Modelos de dados
├── routes/         # Definição de rotas
├── services/       # Serviços utilitários
└── server.ts       # Ponto de entrada da aplicação
```

### Próximos Passos na Modernização
- [ ] Migração completa para Fastify
- [ ] Implementação do Prisma ORM
- [ ] Testes automatizados (TDD)
- [ ] Documentação com Swagger
- [ ] CI/CD com GitHub Actions
`yarn knex:seed or npm run knex:seed`

## Rodando a Aplicação
- Production Mode
`yarn start or npm start`
- Dev Mode
`yarn dev or npm run dev`

---
### MIT License
*Copyright (c) 2020 Caio Alberto Fernandes*

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
