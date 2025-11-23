# Tutorial Skeleton

Skeleton de tutorial para desenvolvimento de APIs com NestJS seguindo **Arquitetura Limpa** e **Domain-Driven Design (DDD)**.

## 🏗️ Arquitetura

Este projeto segue a **Arquitetura Limpa** e **Domain-Driven Design (DDD)**, organizando o código em camadas bem definidas:

### Estrutura de Pastas

```
tutorial-skeleton/
├── src/
│   ├── domains/                    # Domínios de Negócio (DDD)
│   │   ├── xxx/              # Domínio xxx
│   │   │   ├── model-entities/    # Entidades do domínio
│   │   │   └── services/          # Use-cases e regras de negócio
│   │   └── index.ts               # Exportações centralizadas
│   │
│   ├── framework/                 # 🔧 Base Estrutural
│   │   ├── auth/                 # Autenticação (JWT, OAuth, etc)
│   │   ├── authorization/        # Controle de acesso e permissões
│   │   ├── config/              # Configurações do sistema
│   │   └── framework.module.ts  # Módulo central do framework
│   │
│   ├── gateways/                 # Camada de Entrada
│   │   ├── controllers/         # Controllers REST
│   │   │   └── health.controller.ts
│   │   └── gateways.module.ts
│   │
│   ├── infrastructure/           # Infraestrutura Externa
│   │   ├── database/            # Configuração de banco de dados
│   │   ├── repositories/        # Implementações de repositórios
│   │   └── infrastructure.module.ts
│   │
│   ├── presentation/             # Formatação de Dados
│   │   └── presenters/          # Formatadores de response
│   │
│   ├── shared/                   # Recursos Comuns
│   │   ├── constants/           # Constantes globais
│   │   ├── enums/               # Enumerações
│   │   ├── exceptions/          # Tratamento de erros customizados
│   │   ├── interfaces/          # Interfaces compartilhadas
│   │   ├── decorators/          # Decorators customizados
│   │   └── index.ts
│   │
│   ├── utils/                    # Funções Utilitárias
│   ├── tests/                    # Configuração de Testes
│   ├── main.ts                   # Ponto de entrada da aplicação
│   └── app.module.ts             # Módulo principal
│
├── .env.example                  # Template de variáveis de ambiente
├── .gitignore                    # Arquivos ignorados pelo Git
├── .eslintrc.js                  # Configuração ESLint
├── .prettierrc                   # Configuração Prettier
├── nest-cli.json                 # Configuração NestJS CLI
├── package.json                  # Dependências e scripts
├── tsconfig.json                 # Configuração TypeScript
├── README.md                     # Documentação do projeto
```

## 🚀 Tecnologias

- **NestJS** - Framework Node.js
- **TypeScript** - Linguagem de programação
- **TypeORM** - ORM para banco de dados
- **PostgreSQL** - Banco de dados
- **Swagger** - Documentação da API
- **JWT** - Autenticação
- **Jest** - Framework de testes
- **ESLint** - Linting de código

## 🛣️ Padrão de Rotas

Seguindo boas práticas de REST API:

### Recursos Gerais
```
/api/v1/{recurso}
```

Exemplos:
- `GET /api/v1/tutorial/cursos` - Lista cursos
- `GET /api/v1/tutorial/cursos/:id` - Busca curso por ID
- `GET /api/v1/health` - Health check da API

## ⚙️ Configuração

### 1. Configurar Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env` e configure as variáveis:

```bash
cp .env.example .env
```

### 2. Iniciar Banco de Dados PostgreSQL

Execute o PostgreSQL com Docker Compose:

```bash
# Iniciar o PostgreSQL em background
docker-compose -f docker-compose.dev.yml up -d

# Verificar se está rodando
docker-compose -f docker-compose.dev.yml ps

# Ver logs do banco (opcional)
docker-compose -f docker-compose.dev.yml logs postgres

# Parar o banco quando não precisar mais
docker-compose -f docker-compose.dev.yml down
```

> **Nota**: O banco de dados utiliza as configurações do arquivo `.env` e persiste os dados em um volume Docker.

### 3. Instalar Dependências

```bash
npm install
```

## 🏃‍♂️ Executar a Aplicação

### Pré-requisitos
- Node.js instalado
- Docker e Docker Compose instalados
- PostgreSQL rodando (via Docker Compose)

### Desenvolvimento
```bash
# 1. Iniciar o banco de dados
docker-compose -f docker-compose.dev.yml up -d

# 2. Instalar dependências (se ainda não fez)
npm install

# 3. Iniciar a aplicação em modo desenvolvimento
npm run start:dev
```

A aplicação estará disponível em:
- **API**: http://localhost:3000/api/v1
- **Swagger**: http://localhost:3000/api/v1/api-docs
- **Health Check**: http://localhost:3000/api/v1/health

### Produção
```bash
npm run build
npm run start:prod
```

## 📚 Documentação da API

A documentação Swagger estará disponível em:
```
http://localhost:3000/api/v1/api-docs
```

### 🗄️ Gerenciamento do Banco de Dados

```bash
# Conectar ao PostgreSQL via linha de comando
docker exec -it tutorial-skeleton-postgres-dev psql -U tutorial_user -d tutorial_db

# Backup do banco
docker exec tutorial-skeleton-postgres-dev pg_dump -U tutorial_user tutorial_db > backup.sql

# Restaurar backup
docker exec -i tutorial-skeleton-postgres-dev psql -U tutorial_user -d tutorial_db < backup.sql

# Verificar logs do banco
docker-compose -f docker-compose.dev.yml logs -f postgres
```

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes e2e
npm run test:e2e

# Cobertura de testes
npm run test:cov
```

## 📝 Scripts Disponíveis

- `npm run build` - Compilar o projeto
- `npm run start` - Iniciar a aplicação
- `npm run start:dev` - Iniciar em modo desenvolvimento
- `npm run start:prod` - Iniciar em modo produção
- `npm run lint` - Executar ESLint
- `npm run test` - Executar testes

## 📚 Módulo Tutorial para Estagiários

Este projeto inclui um **módulo tutorial completo** que demonstra toda a arquitetura na prática!

### **Como Usar:**

1. **Configure o tutorial:**
   ```bash
   # Ver instruções completas
   cat TUTORIAL_SETUP.md
   ```

2. **Crie a tabela de exemplo:**
   ```bash
   docker exec -i tutorial-skeleton-postgres-dev psql -U tutorial_user -d tutorial_db < database-setup-tutorial.sql
   ```

3. **Inicie a aplicação:**
   ```bash
   npm run start:dev
   ```

4. **Teste no Swagger:**
   - Acesse: http://localhost:3000/api/v1/api-docs
   - Procure por: **"Tutorial - Cursos"**

### **Arquivos do Tutorial:**

📚 **10 Passos Completos:**
- **Passo 1:** Entity (mapeamento do banco)
- **Passo 2:** Filter DTO (validação de entrada)
- **Passo 3:** Response DTO (formato de saída)
- **Passo 4:** Repository Interface (contrato)
- **Passo 5:** Repository Implementation (TypeORM)
- **Passo 6:** Query Services (lógica de negócio)
- **Passo 7:** Presenter (formatação)
- **Passo 8:** Controller (endpoints HTTP)
- **Passo 9:** Module (configuração)
- **Passo 10:** Testes (Jest)

📖 **Documentação:**
- `src/domains/tutorial/README.md` - Guia completo
- `src/domains/tutorial/TUTORIAL_FLUXO.md` - Diagrama visual
- `TUTORIAL_SETUP.md` - Setup e testes

Cada arquivo tem **comentários detalhados** explicando o que fazer!
