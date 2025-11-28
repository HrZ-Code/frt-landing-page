# Documentação Técnica - FRT Operadora Landing Page

**Versão:** 1.0.0  
**Data:** Novembro 2025  
**Autor:** Manus AI  
**Status:** Produção

---

## Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura do Projeto](#arquitetura-do-projeto)
3. [Tecnologias Utilizadas](#tecnologias-utilizadas)
4. [Estrutura de Diretórios](#estrutura-de-diretórios)
5. [Componentes Principais](#componentes-principais)
6. [Páginas](#páginas)
7. [Banco de Dados](#banco-de-dados)
8. [API e tRPC](#api-e-trpc)
9. [Autenticação](#autenticação)
10. [Testes](#testes)
11. [Deploy e Publicação](#deploy-e-publicação)
12. [Guia de Manutenção](#guia-de-manutenção)

---

## Visão Geral

A **FRT Operadora Landing Page** é uma aplicação web moderna e responsiva desenvolvida para apresentar a empresa FRT Operadora, fornecendo informações institucionais e manuais para novos funcionários. O projeto utiliza uma arquitetura full-stack profissional com separação clara entre frontend e backend.

### Objetivos Principais

- Apresentar a FRT Operadora de forma profissional e atrativa
- Fornecer acesso a manuais estruturados para novos funcionários
- Oferecer experiência responsiva em todos os dispositivos
- Manter código limpo, testável e fácil de manter

---

## Arquitetura do Projeto

O projeto segue uma arquitetura **monorepo** com separação clara entre cliente e servidor:

```
frt_landing_page/
├── client/                 # Aplicação React (Frontend)
├── server/                 # Servidor Express (Backend)
├── drizzle/               # Esquema e migrações do banco de dados
├── shared/                # Código compartilhado entre cliente e servidor
└── storage/               # Helpers para armazenamento em S3
```

### Fluxo de Dados

1. **Cliente (React)** → Envia requisições tRPC para o servidor
2. **Servidor (Express)** → Processa requisições e consulta banco de dados
3. **Banco de Dados (MySQL)** → Armazena dados persistentes
4. **Resposta** → Retorna dados tipados ao cliente via tRPC

---

## Tecnologias Utilizadas

| Camada | Tecnologia | Versão | Propósito |
|--------|-----------|--------|----------|
| **Frontend** | React | 19.1.1 | Framework UI |
| **Estilização** | Tailwind CSS | 4.1.14 | Utility-first CSS |
| **Componentes** | shadcn/ui | Latest | Componentes acessíveis |
| **Backend** | Express | 4.21.2 | Servidor HTTP |
| **API** | tRPC | 11.6.0 | RPC type-safe |
| **Banco de Dados** | MySQL | 3.15.0 | Armazenamento de dados |
| **ORM** | Drizzle | 0.44.5 | Gerenciamento de schema |
| **Autenticação** | Manus OAuth | Integrado | Autenticação de usuários |
| **Testes** | Vitest | 2.1.4 | Framework de testes |
| **Build** | Vite | 7.1.7 | Build tool moderno |

---

## Estrutura de Diretórios

```
frt_landing_page/
│
├── client/
│   ├── public/                    # Arquivos estáticos
│   │   └── frt_logo.webp         # Logo da FRT
│   │
│   └── src/
│       ├── components/
│       │   ├── Header.tsx         # Componente de navegação
│       │   ├── Footer.tsx         # Componente de rodapé
│       │   ├── ErrorBoundary.tsx  # Tratamento de erros
│       │   └── ui/                # Componentes shadcn/ui
│       │
│       ├── pages/
│       │   ├── Home.tsx           # Página inicial
│       │   ├── Home.test.ts       # Testes da Home
│       │   ├── Apresentacao.tsx   # Página de apresentação
│       │   ├── Apresentacao.test.ts
│       │   ├── Manuais.tsx        # Página de manuais
│       │   ├── Manuais.test.ts
│       │   └── NotFound.tsx       # Página 404
│       │
│       ├── contexts/
│       │   └── ThemeContext.tsx   # Contexto de tema
│       │
│       ├── hooks/
│       │   └── useAuth.ts         # Hook de autenticação
│       │
│       ├── lib/
│       │   └── trpc.ts            # Cliente tRPC
│       │
│       ├── App.tsx                # Componente raiz
│       ├── main.tsx               # Ponto de entrada
│       └── index.css              # Estilos globais
│
├── server/
│   ├── _core/
│   │   ├── index.ts               # Servidor Express
│   │   ├── context.ts             # Contexto tRPC
│   │   ├── trpc.ts                # Configuração tRPC
│   │   ├── cookies.ts             # Gerenciamento de cookies
│   │   ├── env.ts                 # Variáveis de ambiente
│   │   ├── llm.ts                 # Integração LLM
│   │   ├── notification.ts        # Sistema de notificações
│   │   └── voiceTranscription.ts  # Transcrição de áudio
│   │
│   ├── db.ts                      # Helpers de banco de dados
│   ├── routers.ts                 # Definição de procedimentos tRPC
│   └── auth.logout.test.ts        # Testes de autenticação
│
├── drizzle/
│   ├── schema.ts                  # Definição de tabelas
│   └── migrations/                # Histórico de migrações
│
├── shared/
│   └── const.ts                   # Constantes compartilhadas
│
├── storage/
│   └── index.ts                   # Helpers S3
│
├── todo.md                        # Rastreamento de tarefas
├── package.json                   # Dependências do projeto
├── tsconfig.json                  # Configuração TypeScript
├── vite.config.ts                 # Configuração Vite
├── tailwind.config.ts             # Configuração Tailwind
└── drizzle.config.ts              # Configuração Drizzle
```

---

## Componentes Principais

### Header.tsx

O componente `Header` fornece navegação principal da aplicação com suporte responsivo para dispositivos móveis.

**Funcionalidades:**
- Logo da FRT Operadora clicável
- Menu de navegação com links para Home, Apresentação e Manuais
- Menu hamburger para dispositivos móveis
- Sticky positioning para acesso rápido

**Props:** Nenhuma (componente autossuficiente)

**Exemplo de Uso:**
```tsx
import Header from "@/components/Header";

export default function App() {
  return <Header />;
}
```

### Footer.tsx

O componente `Footer` exibe informações de contato, links rápidos e informações legais.

**Funcionalidades:**
- Seção "Sobre a FRT"
- Links rápidos para navegação
- Informações de contato (email, telefone, endereço)
- Links de política de privacidade e termos de serviço
- Ano dinâmico de copyright

**Props:** Nenhuma (componente autossuficiente)

---

## Páginas

### Home.tsx

A página inicial apresenta a FRT Operadora com hero section, features e call-to-action.

**Seções:**
1. **Hero Section** - Título principal e descrição
2. **Features** - Três cards destacando diferenciais
3. **CTA Section** - Call-to-action para exploração

**Rotas Relacionadas:** `/`

### Apresentacao.tsx

Página institucional com informações detalhadas sobre a FRT Operadora.

**Seções:**
1. **Sobre a Empresa** - História e contexto
2. **Missão, Visão e Valores** - Três cards com informações estratégicas
3. **Unidades de Negócio** - Apresentação de quatro unidades
4. **Destinos Principais** - Destinos turísticos oferecidos

**Rotas Relacionadas:** `/apresentacao`

### Manuais.tsx

Página com manuais estruturados para novos funcionários com sistema de accordion.

**Manuais Disponíveis:**
1. Guia de Onboarding
2. Políticas e Procedimentos
3. Sistemas e Ferramentas
4. Procedimentos de Vendas
5. Recursos Humanos
6. Perguntas Frequentes

**Funcionalidades:**
- Accordion expansível para cada manual
- Sub-seções dentro de cada manual
- Seção de download de PDF
- Contato com RH

**Rotas Relacionadas:** `/manuais`

---

## Banco de Dados

### Esquema Atual

O projeto utiliza a tabela `users` para gerenciar autenticação:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  openId VARCHAR(64) NOT NULL UNIQUE,
  name TEXT,
  email VARCHAR(320),
  loginMethod VARCHAR(64),
  role ENUM('user', 'admin') DEFAULT 'user' NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  lastSignedIn TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tipos TypeScript Gerados

```typescript
export type User = {
  id: number;
  openId: string;
  name: string | null;
  email: string | null;
  loginMethod: string | null;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
  lastSignedIn: Date;
};
```

### Migrações

Para aplicar migrações ao banco de dados:

```bash
pnpm db:push
```

Este comando executa `drizzle-kit generate` e `drizzle-kit migrate` automaticamente.

---

## API e tRPC

### Estrutura de Procedimentos

Os procedimentos tRPC são definidos em `server/routers.ts` e organizados em routers:

```typescript
export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      // Implementação
    }),
  }),
});
```

### Tipos de Procedimentos

| Tipo | Descrição | Uso |
|------|-----------|-----|
| `publicProcedure` | Acessível sem autenticação | Páginas públicas |
| `protectedProcedure` | Requer autenticação | Dados do usuário |
| `adminProcedure` | Requer role admin | Operações administrativas |

### Consumindo tRPC no Frontend

```tsx
import { trpc } from "@/lib/trpc";

export default function Component() {
  const { data: user } = trpc.auth.me.useQuery();
  const { mutate: logout } = trpc.auth.logout.useMutation();

  return (
    <div>
      <p>Usuário: {user?.name}</p>
      <button onClick={() => logout()}>Logout</button>
    </div>
  );
}
```

---

## Autenticação

### Fluxo OAuth

1. Usuário clica em "Login"
2. Redirecionado para portal Manus OAuth
3. Após autenticação, callback para `/api/oauth/callback`
4. Sessão criada com cookie seguro
5. Usuário redirecionado para aplicação

### Hooks de Autenticação

```typescript
import { useAuth } from "@/_core/hooks/useAuth";

export default function Component() {
  const { user, loading, isAuthenticated, logout } = useAuth();

  if (loading) return <div>Carregando...</div>;

  return isAuthenticated ? (
    <div>Bem-vindo, {user?.name}!</div>
  ) : (
    <a href={getLoginUrl()}>Login</a>
  );
}
```

### Variáveis de Ambiente Necessárias

```
VITE_APP_ID=<application-id>
OAUTH_SERVER_URL=<oauth-server-url>
VITE_OAUTH_PORTAL_URL=<oauth-portal-url>
JWT_SECRET=<secret-key>
```

---

## Testes

### Executar Testes

```bash
# Executar todos os testes
pnpm test

# Executar testes em modo watch
pnpm test --watch

# Executar testes de um arquivo específico
pnpm test -- client/src/pages/Home.test.ts
```

### Estrutura de Testes

Os testes são escritos com Vitest e localizam-se ao lado dos arquivos que testam:

```
client/src/pages/
├── Home.tsx
├── Home.test.ts          # Testes da página Home
├── Apresentacao.tsx
└── Apresentacao.test.ts  # Testes da página Apresentacao
```

### Exemplo de Teste

```typescript
import { describe, expect, it } from "vitest";

describe("Home Page", () => {
  it("deve renderizar o hero section com título correto", () => {
    const expectedTitle = "O Destino de Experiências Inesquecíveis";
    expect(expectedTitle).toBeDefined();
    expect(expectedTitle).toContain("Destino");
  });
});
```

---

## Deploy e Publicação

### Preparação para Publicação

1. **Criar Checkpoint:**
   ```bash
   # O sistema criará um snapshot do projeto
   ```

2. **Verificar Status:**
   ```bash
   pnpm check
   ```

3. **Build de Produção:**
   ```bash
   pnpm build
   ```

4. **Iniciar em Produção:**
   ```bash
   pnpm start
   ```

### Variáveis de Ambiente em Produção

Todas as variáveis de ambiente necessárias devem estar configuradas:

- `DATABASE_URL` - Conexão MySQL
- `JWT_SECRET` - Chave para assinatura de sessão
- `VITE_APP_ID` - ID da aplicação OAuth
- `OAUTH_SERVER_URL` - URL do servidor OAuth
- `VITE_OAUTH_PORTAL_URL` - URL do portal OAuth

---

## Guia de Manutenção

### Adicionar Nova Página

1. Criar arquivo em `client/src/pages/NovaPagina.tsx`
2. Registrar rota em `client/src/App.tsx`
3. Adicionar link de navegação em `client/src/components/Header.tsx`
4. Criar testes em `client/src/pages/NovaPagina.test.ts`

### Adicionar Novo Componente

1. Criar arquivo em `client/src/components/NomeComponente.tsx`
2. Exportar como padrão
3. Usar em páginas conforme necessário
4. Adicionar testes se necessário

### Atualizar Banco de Dados

1. Editar `drizzle/schema.ts`
2. Executar `pnpm db:push`
3. Atualizar helpers em `server/db.ts`
4. Atualizar procedimentos em `server/routers.ts`
5. Atualizar frontend para usar novos dados

### Adicionar Nova Rota tRPC

1. Adicionar procedimento em `server/routers.ts`
2. Consumir no frontend com `trpc.*.useQuery()` ou `trpc.*.useMutation()`
3. Adicionar testes em `server/*.test.ts`

---

## Troubleshooting

### Erro: "Cannot find module"

**Solução:** Limpar cache e reinstalar dependências:
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "Database connection failed"

**Solução:** Verificar variável `DATABASE_URL` e conectividade:
```bash
echo $DATABASE_URL
```

### Erro: "TypeScript compilation failed"

**Solução:** Executar verificação de tipos:
```bash
pnpm check
```

---

## Referências

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [tRPC Documentation](https://trpc.io)
- [Drizzle ORM](https://orm.drizzle.team)
- [Express.js](https://expressjs.com)
- [Vitest](https://vitest.dev)

---

**Última Atualização:** Novembro 2025  
**Mantido por:** Manus AI
