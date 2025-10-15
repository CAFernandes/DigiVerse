# Testes da API Digimon

Este diretório contém os testes automatizados para a API REST Digimon.

## Estrutura dos Testes

```
tests/
├── unit/                    # Testes unitários
│   └── models/             # Testes dos models
│       └── DigimonPrisma.test.ts
└── integration/            # Testes de integração
    └── api.test.ts         # Testes dos endpoints da API
```

## Tipos de Testes

### 🧪 Testes Unitários
- **Objetivo**: Testar unidades individuais de código (models, funções)
- **Ferramentas**: Jest com mocks do Prisma Client
- **Cobertura**: Lógica dos models DigimonPrisma
- **Quantidade**: 5 testes

### 🔗 Testes de Integração
- **Objetivo**: Testar a integração entre componentes (API completa)
- **Ferramentas**: Jest com fetch API
- **Cobertura**: Endpoints reais da API
- **Quantidade**: 7 testes
- **Pré-requisito**: Servidor rodando em `http://localhost:3000`

## Como Executar

### Todos os Testes
```bash
npm test
# ou
npx jest
```

### Apenas Testes Unitários
```bash
npx jest tests/unit/
```

### Apenas Testes de Integração
```bash
# Certifique-se de que o servidor está rodando
npm run dev

# Em outro terminal, execute:
npx jest tests/integration/ --testTimeout=30000
```

### Com Cobertura
```bash
npx jest --coverage
```

## Cenários Testados

### Unitários (DigimonPrisma Model)
- ✅ `getAllDigimon()` - Retorna todos os Digimons formatados
- ✅ `getAllDigimon()` - Retorna array vazio quando não há Digimons
- ✅ `getDigimonByID()` - Retorna Digimon específico quando encontrado
- ✅ `getDigimonByID()` - Retorna erro quando Digimon não encontrado
- ✅ `getDigimonByID()` - Trata erros de banco de dados

### Integração (API Endpoints)
- ✅ `GET /token` - Geração de token JWT
- ✅ `GET /digimon` - Lista todos os Digimons (com autenticação)
- ✅ `GET /digimon` - Retorna 403 sem autenticação
- ✅ `GET /digimon/:id` - Retorna Digimon específico
- ✅ `GET /digimon/:id` - Retorna 404 para Digimon inexistente
- ✅ `GET /digimon/search/:name` - Busca Digimons por nome
- ✅ `GET /digimon/search/:name` - Retorna 202 quando não há resultados

## Configuração do Jest

O Jest está configurado em `jest.config.js` com:
- TypeScript support via `ts-jest`
- Ambiente Node.js
- Cobertura de código habilitada
- Padrões de arquivos de teste configurados

## Mocks Utilizados

### Prisma Client Mock
Para testes unitários, o Prisma Client é mockado para:
- Isolar testes da dependência de banco de dados
- Controlar cenários de sucesso e erro
- Melhorar performance dos testes

### Exemplo de Mock
```typescript
jest.mock('../../../src/database/prisma', () => ({
  __esModule: true,
  default: {
    digimon: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
    },
  },
}));
```

## Boas Práticas Implementadas

- ✅ Separação clara entre testes unitários e integração
- ✅ Mocks apropriados para isolamento de dependências
- ✅ Testes de casos de sucesso e erro
- ✅ Nomenclatura descritiva dos testes
- ✅ Configuração adequada de timeouts para testes de integração
- ✅ Validação de status codes HTTP corretos
- ✅ Verificação de estrutura de resposta da API

## Resultados dos Testes

```
Test Suites: 2 passed, 2 total
Tests:       12 passed, 12 total
Snapshots:   0 total
Time:        ~2.2s
```

Todos os 12 testes estão passando com sucesso! 🎉