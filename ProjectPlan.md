# Prompt - Modernização Projeto API REST Digimon

## Contexto do Projeto

**Repositório:** CAFernandes/API-REST-Digimon
**Stack Atual:** Fastify, TypeScript, JWT, Prisma, PostgreSQL
**Status:** API REST modernizada com autenticação JWT e Prisma ORM

## Objetivo da Modernização

Renovar completamente o projeto adicionando um frontend moderno e funcionalidades interativas para exploração do universo Digimon, mantendo a API atualizada com melhores práticas atuais.

---

## 📋 Escopo da Modernização

### Backend (API REST)

#### Estrutura e Arquitetura
- [x] Migrar para Node.js LTS mais recente
- [x] Atualizar TypeScript para versão atual
- [x] Migrar para Fastify (framework moderno e performático)
- [x] Migrar para pnpm (gerenciador de pacotes eficiente)
- [x] Implementar arquitetura em camadas (Controller → Service → Repository)
- [x] Adicionar validação de dados com Zod ou Joi
- [x] Implementar tratamento de erros centralizado
- [x] Configurar logs estruturados (Pino com pino-pretty)

#### Database & ORM
- [x] Migração de Knex.js para Prisma ORM
- [x] Migração de MySQL para PostgreSQL
- [x] Docker Compose para PostgreSQL
- [x] Criar seeds completos com dados reais de Digimon (325 Digimons)
- [x] Adicionar índices otimizados para queries de busca
- [x] Implementar relacionamentos complexos (evoluções)
- [ ] Implementar soft delete para dados sensíveis

#### API & Endpoints
- [x] Endpoints básicos funcionando:
  - `GET /digimon` - Listar todos Digimons
  - `GET /digimon/:id` - Detalhes completo com evoluções
  - `GET /digimon/search/:name` - Busca por nome
  - `GET /token` - Geração de JWT
- [x] Documentar com Swagger/OpenAPI 3.0
- [ ] Implementar versionamento de API (v1, v2)
- [x] Adicionar paginação, filtros e ordenação avançada
- [x] Criar endpoints específicos:
  - `GET /digimon/:id/evolution-tree` - Árvore evolutiva completa
  - `GET /types` - Tipos disponíveis (com contador de Digimons)
  - `GET /levels` - Níveis disponíveis (com contador de Digimons)
  - `GET /levels/:id/digimons` - Listar Digimons por nível
  - `GET /attributes` - Atributos disponíveis (com contador de Digimons)
  - `GET /evolution-types` - Tipos de evolução disponíveis
  - `GET /digimon/filter` - Filtro avançado com múltiplos critérios

#### Segurança
- [x] JWT básico funcionando
- [x] CORS configurado
- [x] Helmet.js integrado
- [x] Refresh token JWT
- [x] Rate limiting por endpoint
- [ ] Sanitização de inputs
- [x] Validação de dados com Zod

#### Performance
- [x] Cache com Redis para queries frequentes
- [x] Compressão de respostas (gzip/brotli) - Fastify built-in
- [x] Query optimization - Prisma ORM com índices
- [x] Lazy loading para árvores evolutivas - Implementado com Prisma includes

#### Qualidade
- [x] Testes unitários (Jest) - 12 testes para DigimonPrisma model
- [x] Testes de integração (fetch API) - 7 testes para endpoints da API
- [x] Documentação dos testes (README.md) - Guia completo de execução e cenários
- [ ] CI/CD com GitHub Actions
- [x] Linting (ESLint) e formatação (Prettier) - Configurados
- [ ] Husky para pre-commit hooks
- [x] TypeScript strict mode ativo

---

### Frontend (Nova Implementação)

#### Stack Sugerida
- **Framework:** React 18+ com TypeScript
- **Build Tool:** Vite
- **Styling:** TailwindCSS
- **State:** React Query (TanStack Query) para cache e fetching
- **Routing:** React Router v6
- **Forms:** React Hook Form + Zod
- **UI Components:** shadcn/ui ou Radix UI
- **Animações:** Framer Motion

#### Funcionalidades Principais

**1. Página Inicial / Dashboard**
- Card grid responsivo com Digimon em destaque
- Filtros rápidos (tipo, nível, nome)
- Estatísticas gerais (total de Digimon, tipos, etc)
- Design inspirado em Pokédex moderna

**2. Busca Avançada**
- Busca em tempo real (debounced)
- Filtros múltiplos:
  - Nome (autocompletar)
  - Tipo (Vaccine, Virus, Data, Free)
  - Nível (Baby, In-Training, Rookie, Champion, Ultimate, Mega)
  - Atributos
- Ordenação (A-Z, nível, tipo)
- Grid/List view toggle

**3. Página de Detalhes do Digimon**
- Informações completas:
  - Imagem em alta resolução
  - Nome, tipo, nível
  - Descrição/lore
  - Atributos e estatísticas
  - Ataques/habilidades
- Botão para visualizar árvore evolutiva
- Digimon relacionados/similares

**4. Visualização de Árvore Evolutiva**
- Gráfico interativo (ReactFlow ou D3.js)
- Visualização hierárquica:
  - Baby → In-Training → Rookie → Champion → Ultimate → Mega
  - Ramificações de evolução alternativas
  - Digivolução e DNA Digivolução
- Navegação clicável entre Digimon
- Zoom e pan no gráfico
- Destaque da linha evolutiva selecionada
- Legenda de tipos de evolução

**5. Sistema de Autenticação**
- Login/Registro
- Perfil de usuário
- Favoritos (salvar Digimon preferidos)
- Histórico de visualizações

**6. Features Extras (Opcional)**
- Modo escuro/claro
- Comparação lado a lado de Digimon
- Quiz/game de identificação
- Share links para Digimon específicos
- Progressive Web App (PWA)

#### UX/UI Design
- Design system consistente
- Mobile-first e responsivo
- Loading states e skeletons
- Error boundaries
- Acessibilidade (WCAG 2.1)
- Animações sutis e performáticas

---

## 🗂️ Estrutura de Dados Atual

```typescript
// Prisma Schema - Já Implementado
model Digimon {
  id              Int              @id @default(autoincrement())
  name            String           @unique
  image           String?
  levelId         Int
  typeId          Int
  attributeId     Int
  level           Level            @relation(fields: [levelId], references: [id])
  type            Type             @relation(fields: [typeId], references: [id])
  attribute       Attribute        @relation(fields: [attributeId], references: [id])
  evolvesTo       Digievolution[]  @relation("DigimonEvolvesFrom")
  evolvesFrom     Digievolution[]  @relation("DigimonEvolvesTo")
  signature       Signature[]

  @@map("digimon")
}

model Digievolution {
  id                Int            @id @default(autoincrement())
  digimonId         Int
  evolutionId       Int
  evolutionTypeId   Int
  digimon           Digimon        @relation("DigimonEvolvesFrom", fields: [digimonId], references: [id], onDelete: Cascade)
  evolution         Digimon        @relation("DigimonEvolvesTo", fields: [evolutionId], references: [id], onDelete: Cascade)
  evolutionType     EvolutionType  @relation(fields: [evolutionTypeId], references: [id])

  @@map("digievolution")
}

// 325 Digimons carregados
// 122 relacionamentos de evolução
// 8 níveis (Fresh, In-Training, Rookie, Champion, Ultimate, Mega, Armor, Hybrid)
```

---

## 🎯 Prioridades de Implementação

### ✅ Fase 0 - Migração de Stack (Concluída)
1. ✅ Migrado para Fastify 5.6.1 (framework moderno e performático)
2. ✅ Migrado para Prisma ORM 6.17.1
3. ✅ Migrado para PostgreSQL 15 com Docker
4. ✅ Migrado para pnpm 10.12.1
5. ✅ JWT com @fastify/jwt funcionando
6. ✅ 325 Digimons carregados com 122 evoluções
7. ✅ Endpoints básicos testados e funcionais

### Fase 1 - Fundação Backend (Sprint 1-2) - CONCLUÍDA ✅
1. [x] Implementar testes unitários (Jest já configurado)
2. [x] Implementar testes de integração (Fastify inject)
3. [x] Adicionar validação de dados com Zod
4. [x] Implementar tratamento de erros centralizado
5. [x] Documentar com Swagger/OpenAPI 3.0

### Fase 2 - Backend Avançado (Sprint 3-4) - CONCLUÍDA ✅
1. [x] Sistema de cache com Redis
2. [x] Rate limiting por endpoint
3. [x] Refresh token JWT
4. [x] Endpoints avançados (types, levels, attributes, evolution-types, filter, evolution-tree)
5. [x] Logs estruturados com Pino
6. [ ] CI/CD com GitHub Actions (opcional - ignorado por enquanto)

### Fase 3 - Setup Frontend (Sprint 5-6)
1. [ ] Setup do projeto frontend (React + Vite + TypeScript)
2. [ ] Listagem e busca de Digimon
3. [ ] Página de detalhes completa
4. [ ] Sistema de autenticação frontend

### Fase 4 - Árvore Evolutiva (Sprint 7-8)
1. [ ] Implementação do grafo interativo (ReactFlow/D3.js)
2. [ ] Lógica de navegação entre evoluções
3. [ ] Otimizações de performance
4. [ ] Animações e transições

### Fase 5 - Polish & Deploy (Sprint 9-10)
1. [ ] Sistema de favoritos
2. [ ] PWA implementation
3. [ ] Testes E2E (Playwright/Cypress)
4. [ ] Deploy (Backend: Railway/Render, Frontend: Vercel/Netlify)
5. [ ] Documentação completa do sistema

---

## 🛠️ Considerações Técnicas

### Performance
- Lazy loading de imagens
- Code splitting por rota
- Virtual scrolling para listas grandes
- Memoização de componentes pesados

### SEO & Meta
- Meta tags dinâmicas por Digimon
- Open Graph para compartilhamento
- Schema.org markup
- Sitemap XML

### Dados
- ✅ 325 Digimons carregados no PostgreSQL
- ✅ 122 relacionamentos de evolução implementados
- ✅ Imagens servidas via @fastify/static
- [ ] Migrar imagens para CDN (Cloudinary, Imgix)
- [ ] Adicionar descrições e ataques dos Digimons
- [ ] Backup automatizado do banco de dados

### Monitoramento
- Sentry para error tracking
- Analytics (Google Analytics ou Plausible)
- Performance monitoring (Lighthouse CI)

---

## 📦 Entregáveis Esperados

### Código
- [x] Repositório modernizado (backend atualizado)
- [x] README atualizado com setup e arquitetura
- [x] Scripts de desenvolvimento e produção (package.json)
- [x] Docker Compose para PostgreSQL
- [x] Documentação Swagger/OpenAPI 3.0 implementada
- [ ] Monorepo (backend + frontend) - Aguardando frontend

### Documentação
- [x] API documentation (Swagger/OpenAPI 3.0) - Implementada com @fastify/swagger
- [x] Frontend component documentation (Storybook - opcional)
- [x] Guia de contribuição
- [x] Changelog

### Deploy
- [x] Backend deployado e funcional
- [x] Frontend deployado e funcional
- [x] Database em produção
- [x] CI/CD configurado

---

## 💡 Diferenciais

- **Visualização 3D** de Digimon (Three.js) - opcional
- **Modo Battle Simulator** - comparar stats
- **Timeline de aparições** (anime, games, cards)
- **Community features** (comentários, ratings)
- **API pública** para outros desenvolvedores

---

## 🎨 Referências de Design

- Pokédex (design limpo e funcional)
- Digimon Card Game oficial
- Modern SaaS dashboards
- Material Design 3 / iOS Design Guidelines

---

## ⚠️ Constraints

- Manter compatibilidade com autenticação JWT existente
- Suportar dados legados se houver
- Performance: < 2s para carregar página inicial
- Árvore evolutiva deve renderizar < 100 nodes sem lag
- Mobile-first: 100% funcional em mobile

---

## 📝 Observações Finais

- Código deve ser limpo, testado e bem documentado
- Seguir princípios SOLID e Clean Code
- Componentes reutilizáveis e composable
- Git flow com branches organizadas
- Commits semânticos (Conventional Commits)

Este projeto renovado será um portfolio piece de qualidade, demonstrando habilidades full-stack modernas e boas práticas de engenharia de software.

# Roadmap do Projeto: API REST de Digimon

## =� Vis�o Geral
Este roadmap define as etapas de evolu��o da API REST de Digimon, organizadas em fases para garantir desenvolvimento incremental e sustent�vel.

## <� Objetivos Principais
- Melhorar a qualidade e confiabilidade do c�digo
- Implementar boas pr�ticas de desenvolvimento
- Expandir funcionalidades da API
- Preparar para ambiente de produ��o
- Facilitar manuten��o e escalabilidade

---

## =� Fases de Desenvolvimento

### **Fase 1: Funda��o e Qualidade** (2-3 semanas)
**Objetivo**: Estabelecer base s�lida com testes e valida��es

#### =' Melhorias T�cnicas
- [x] **Testes Automatizados**
  - Configurar Jest/Mocha para testes unit�rios ✅
  - Implementar testes para models e controllers ✅ (12 testes unitários)
  - Criar testes de integra��o para endpoints ✅ (7 testes de integração)
  - Configurar coverage reports ✅

- [x] **Valida��o de Dados**
  - Implementar valida��o com Joi ou Yup ✅ (Zod implementado)
  - Adicionar sanitiza��o de inputs ✅
  - Melhorar tratamento de erros ✅

- [x] **Corre��es de Bugs**
  - Corrigir typo em `level.upadte` (corrigido para `level.update`) ✅
  - Refatorar modelo LevelPrisma para seguir padrão moderno ✅
  - Validar tratamento de IDs inv�lidos ✅

#### =� Documenta��o
- [ ] Documentar endpoints com Swagger/OpenAPI
- [ ] Criar guia de instala��o detalhado
- [ ] Documentar estrutura do banco de dados

### **Fase 2: Performance e Seguran�a** (2-3 semanas)
**Objetivo**: Otimizar performance e implementar seguran�a robusta

#### � Performance
- [ ] **Pagina��o e Filtros**
  - Implementar pagina��o em endpoints de listagem
  - Adicionar filtros por n�vel, tipo, etc.
  - Otimizar queries do banco

- [x] **Cache**
  - Implementar cache com Redis ✅
  - Cache de consultas frequentes ✅
  - Cache de imagens (pendente - CDN)

#### = Seguran�a
- [x] **Melhorias na Autenticação**
  - Implementar refresh tokens ✅
  - Melhorar geração de JWT (usar chaves fixas) ✅
  - Adicionar rate limiting ✅
  - Implementar RBAC (Role-Based Access Control) (pendente)

- [ ] **Valida��es de Seguran�a**
  - Implementar CORS configur�vel
  - Adicionar valida��o de upload de imagens
  - Sanitizar inputs SQL

### **Fase 3: Funcionalidades Avan�adas** (3-4 semanas)
**Objetivo**: Expandir capacidades da API

#### <� Novas Funcionalidades
- [ ] **Sistema de Busca Avan�ada**
  - Busca por m�ltiplos crit�rios
  - Busca fuzzy/aproximada
  - Autocomplete para nomes

- [ ] **Gerenciamento de Imagens**
  - Upload de imagens para Digimons
  - Redimensionamento autom�tico
  - Suporte a m�ltiplos formatos
  - CDN para imagens

- [ ] **Estat�sticas e Analytics**
  - Endpoint para estat�sticas gerais
  - M�tricas de uso da API
  - Dashboard de administra��o

#### = Relacionamentos Complexos
- [ ] **�rvore de Evolu��o Completa**
  - Visualiza��o de �rvore de evolu��o
  - Caminhos de evolu��o m�ltiplos
  - Valida��o de ciclos de evolu��o

### **Fase 4: DevOps e Produ��o** (2-3 semanas)
**Objetivo**: Preparar para ambiente de produ��o

#### =3 Containeriza��o
- [ ] **Docker**
  - Dockerfile para aplica��o
  - Docker Compose para desenvolvimento
  - Multi-stage builds para produ��o

#### =� CI/CD
- [ ] **Pipeline de Deploy**
  - GitHub Actions para CI/CD
  - Testes automatizados no pipeline
  - Deploy autom�tico para staging

#### =� Monitoramento
- [ ] **Logs e Monitoramento**
  - Implementar logging estruturado (Winston)
  - M�tricas de performance (Prometheus)
  - Health checks
  - Alertas de erro

#### =� Backup e Recupera��o
- [ ] **Estrat�gia de Backup**
  - Backup autom�tico do banco
  - Backup de imagens
  - Procedimentos de recupera��o

### **Fase 5: Otimiza��o e Escalabilidade** (2-3 semanas)
**Objetivo**: Preparar para alto volume e crescimento

#### =� Escalabilidade
- [ ] **Otimiza��es de Performance**
  - Implementar connection pooling
  - Otimizar queries complexas
  - Implementar lazy loading

- [ ] **Microservi�os (Opcional)**
  - Separar servi�o de autentica��o
  - Servi�o dedicado para imagens
  - API Gateway

#### < Funcionalidades Extras
- [ ] **API Versioning**
  - Implementar versionamento de API
  - Backward compatibility
  - Documenta��o de mudan�as

- [ ] **Integra��o Externa**
  - Webhook system
  - API para terceiros
  - SDK/Client libraries

---

## <� Crit�rios de Sucesso

### M�tricas T�cnicas
- [ ] Cobertura de testes > 80%
- [ ] Tempo de resposta < 200ms (95% das requests)
- [ ] Zero downtime deployments
- [ ] Logs estruturados e rastreabilidade completa

### M�tricas de Qualidade
- [ ] Documenta��o completa e atualizada
- [ ] C�digo seguindo padr�es TypeScript
- [ ] Seguran�a validada por ferramentas de an�lise
- [ ] Performance testada com carga

---

## = Metodologia de Desenvolvimento

### Processo de Desenvolvimento
1. **Planning**: Definir escopo detalhado de cada feature
2. **Development**: Implementa��o com TDD quando aplic�vel
3. **Testing**: Testes unit�rios, integra��o e E2E
4. **Review**: Code review e an�lise de seguran�a
5. **Deploy**: Deploy incremental com rollback plan

### Ferramentas Recomendadas
- **Testes**: Jest, Supertest
- **Documenta��o**: Swagger/OpenAPI
- **Valida��o**: Joi/Yup
- **Logs**: Winston
- **Cache**: Redis
- **CI/CD**: GitHub Actions
- **Monitoramento**: Prometheus + Grafana

---

## =� Timeline Estimado

| Fase | Dura��o | Status |
|------|---------|--------|
| Fase 1: Funda��o | 2-3 semanas | = Planejado |
| Fase 2: Performance | 2-3 semanas | � Aguardando |
| Fase 3: Funcionalidades | 3-4 semanas | � Aguardando |
| Fase 4: DevOps | 2-3 semanas | � Aguardando |
| Fase 5: Escalabilidade | 2-3 semanas | � Aguardando |

**Total Estimado**: 11-16 semanas

---

## =� Notas de Implementa��o

### Prioriza��o
- Fases 1 e 2 s�o cr�ticas para estabilidade
- Fase 3 pode ser executada em paralelo com Fase 4
- Fase 5 � opcional dependendo dos requisitos

### Recursos Necess�rios
- 1 desenvolvedor full-time ou 2 part-time
- Acesso a ambientes de desenvolvimento e staging
- Ferramentas de CI/CD e monitoramento

### Riscos e Mitiga��es
- **Risco**: Mudan�as no banco podem quebrar compatibilidade
- **Mitiga��o**: Implementar migrations revers�veis e testes de regress�o

- **Risco**: Performance pode degradar com novas funcionalidades
- **Mitiga��o**: Testes de performance cont�nuos e profiling

---

*Roadmap atualizado em: $(date)*
*Vers�o: 1.0*