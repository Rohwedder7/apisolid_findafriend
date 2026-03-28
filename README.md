# FindAFriend

Sistema de adoção de animais. ORGs cadastram e gerenciam pets disponíveis para adoção. Interessados entram em contato diretamente com a ORG via WhatsApp.

## Stack

**Backend**
- Node.js + TypeScript
- Fastify + Zod
- Prisma 7 (PostgreSQL)
- JWT para autenticação
- Vitest + Supertest para testes

**Frontend**
- React 19 + TypeScript
- Vite + Tailwind CSS v4
- React Router v6
- Axios

**Infraestrutura**
- Docker + Docker Compose (PostgreSQL via Bitnami)
- GitHub Actions (CI)

## Arquitetura

O backend segue os princípios SOLID com separação clara de responsabilidades:

```
src/
├── http/
│   ├── controllers/     # Camada HTTP (entrada/saída)
│   ├── middlewares/     # JWT verification
│   └── routes/          # Registro de rotas
├── use-cases/           # Regras de negócio
│   ├── errors/          # Erros de domínio tipados
│   └── factories/       # Injeção de dependência
├── repositories/
│   ├── in-memory/       # Implementação para testes unitários
│   └── prisma/          # Implementação para produção
└── lib/                 # Configuração do Prisma client
```

## Pré-requisitos

- Node.js 20+
- Docker e Docker Compose

## Configuração

```bash
# Clone o repositório
git clone <url>
cd FindAFriend

# Instale as dependências do backend
npm install

# Instale as dependências do frontend
cd web && npm install && cd ..

# Configure as variáveis de ambiente
cp .env.example .env
```

O arquivo `.env` gerado já contém os valores padrão para desenvolvimento local.

## Banco de dados

```bash
# Suba o PostgreSQL com Docker
npm run db:up

# Gere o Prisma Client
npm run db:generate

# Execute as migrations
npm run db:migrate
```

## Rodando o projeto

```bash
# Backend (porta 3333)
npm run dev

# Frontend (porta 5173) — em outro terminal
cd web
npm run dev
```

O frontend proxy `/api/*` automaticamente para `localhost:3333`.

## Rotas da API

### ORGs

| Método | Rota | Autenticação | Descrição |
|--------|------|:---:|-----------|
| `POST` | `/orgs` | — | Cadastrar uma ORG |
| `POST` | `/sessions` | — | Login de ORG (retorna JWT) |

### Pets

| Método | Rota | Autenticação | Descrição |
|--------|------|:---:|-----------|
| `POST` | `/orgs/pets` | ✓ | Cadastrar um pet |
| `GET` | `/pets?city=` | — | Listar pets por cidade |
| `GET` | `/pets/:petId` | — | Detalhes de um pet |

**Filtros opcionais em `GET /pets`:** `age`, `size`, `energy_level`, `independence`, `environment`

### Exemplos

**Cadastrar ORG**
```http
POST /orgs
Content-Type: application/json

{
  "name": "Patinhas Felizes",
  "email": "contato@patinhas.com",
  "password": "senha123",
  "whatsapp": "+5511999999999",
  "address": "Rua das Flores, 100",
  "city": "São Paulo",
  "state": "SP",
  "zip_code": "01310-100",
  "latitude": -23.55052,
  "longitude": -46.633308
}
```

**Login**
```http
POST /sessions
Content-Type: application/json

{
  "email": "contato@patinhas.com",
  "password": "senha123"
}
```

**Cadastrar pet** *(requer Authorization: Bearer \<token\>)*
```http
POST /orgs/pets
Content-Type: application/json

{
  "name": "Rex",
  "description": "Cachorro dócil e brincalhão.",
  "age": "filhote",
  "size": "médio",
  "energy_level": "alto",
  "independence": "baixo",
  "environment": "amplo"
}
```

**Listar pets**
```http
GET /pets?city=São Paulo&age=filhote&size=médio
```

## Testes

```bash
# Suba o banco de dados (necessário para testes e2e)
npm run db:up

# Execute as migrations no banco de testes
npm run test:migrate

# Todos os testes (unitários + e2e)
npm test

# Modo watch
npm run test:watch

# Com cobertura
npm run test:coverage
```

Os testes unitários usam repositórios in-memory e não dependem de banco. Os testes e2e sobem a aplicação real e rodam contra o banco de testes `findafriend_test`.

## Build

```bash
# Backend
npm run build
npm start

# Frontend
cd web
npm run build
npm run preview
```

## Variáveis de ambiente

| Variável | Descrição | Exemplo |
|---|---|---|
| `DATABASE_URL` | URL de conexão PostgreSQL | `postgresql://docker:docker@localhost:5432/findafriend` |
| `JWT_SECRET` | Segredo para assinatura dos tokens | `minha-chave-secreta` |

## CI

O projeto possui um workflow no GitHub Actions que executa automaticamente em todo push e pull request:

1. **Backend**: typecheck → testes unitários → testes e2e (com PostgreSQL como service) → build
2. **Frontend**: lint → build (inclui typecheck)

O arquivo de configuração está em `.github/workflows/ci.yml`.

## Regras de negócio

- A **cidade é obrigatória** para listar pets
- Uma ORG deve obrigatoriamente ter **endereço e WhatsApp**
- Todo pet precisa estar **vinculado a uma ORG**
- Rotas administrativas exigem **autenticação JWT**
- O contato para adoção é feito diretamente via **WhatsApp da ORG**
