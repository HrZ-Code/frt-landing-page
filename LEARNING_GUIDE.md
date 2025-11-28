# Guia de Aprendizado e Refatoração - FRT Operadora Landing Page

**Versão:** 1.0.0  
**Data:** Novembro 2025  
**Autor:** Manus AI  
**Objetivo:** Ensinar como refazer e estender o projeto do zero

---

## Índice

1. [Introdução](#introdução)
2. [Pré-requisitos](#pré-requisitos)
3. [Entendendo a Arquitetura](#entendendo-a-arquitetura)
4. [Passo a Passo: Recriando o Projeto](#passo-a-passo-recriando-o-projeto)
5. [Criando Componentes](#criando-componentes)
6. [Criando Páginas](#criando-páginas)
7. [Estilização com Tailwind](#estilização-com-tailwind)
8. [Integração com Banco de Dados](#integração-com-banco-de-dados)
9. [Criando Testes](#criando-testes)
10. [Publicação no GitHub](#publicação-no-github)

---

## Introdução

Este guia foi desenvolvido para ensinar como reconstruir o projeto **FRT Operadora Landing Page** do zero. Você aprenderá conceitos fundamentais de desenvolvimento web moderno, desde a configuração inicial até a publicação em produção.

### O que você aprenderá

- Configurar um projeto React full-stack com tRPC
- Criar componentes reutilizáveis com React e Tailwind CSS
- Estruturar páginas com navegação
- Integrar banco de dados com Drizzle ORM
- Escrever testes com Vitest
- Publicar código no GitHub

### Tempo Estimado

- Iniciante: 8-12 horas
- Intermediário: 4-6 horas
- Avançado: 2-3 horas

---

## Pré-requisitos

Antes de começar, você precisa ter instalado:

| Ferramenta | Versão | Propósito |
|-----------|--------|----------|
| Node.js | 18+ | Runtime JavaScript |
| pnpm | 10+ | Gerenciador de pacotes |
| Git | 2.30+ | Controle de versão |
| VS Code | Latest | Editor de código |

### Instalação de Pré-requisitos

```bash
# Verificar Node.js
node --version

# Instalar pnpm globalmente
npm install -g pnpm

# Verificar pnpm
pnpm --version

# Verificar Git
git --version
```

---

## Entendendo a Arquitetura

### Conceitos Fundamentais

**1. Monorepo:**
Um projeto que contém múltiplas aplicações (frontend e backend) em um único repositório.

```
frt_landing_page/
├── client/        # Aplicação React (Frontend)
├── server/        # Servidor Express (Backend)
├── drizzle/       # Banco de dados
└── shared/        # Código compartilhado
```

**2. tRPC (TypeScript RPC):**
Um framework que permite chamar funções do servidor como se fossem locais, com type-safety completo.

```typescript
// No servidor
export const appRouter = router({
  hello: publicProcedure.query(() => "Olá!")
});

// No cliente
const message = await trpc.hello.useQuery();
```

**3. Tailwind CSS:**
Um framework CSS utility-first que permite estilizar componentes sem escrever CSS customizado.

```tsx
<div className="bg-blue-600 text-white p-4 rounded-lg">
  Estilizado com Tailwind
</div>
```

**4. React Hooks:**
Funções que permitem usar state e outros recursos do React em componentes funcionais.

```typescript
const [count, setCount] = useState(0);
const [data, setData] = useState(null);
```

### Fluxo de Dados

```
1. Usuário interage com componente React
   ↓
2. Componente chama tRPC procedure
   ↓
3. Servidor recebe requisição
   ↓
4. Servidor consulta banco de dados
   ↓
5. Servidor retorna dados tipados
   ↓
6. Componente atualiza estado
   ↓
7. Interface é renderizada
```

---

## Passo a Passo: Recriando o Projeto

### Fase 1: Inicialização do Projeto

#### Passo 1.1: Criar Diretório Base

```bash
mkdir frt_landing_page
cd frt_landing_page
git init
```

#### Passo 1.2: Inicializar Projeto Node

```bash
pnpm init
```

Isso cria um arquivo `package.json` vazio. Você precisará adicionar dependências manualmente ou usar um template.

#### Passo 1.3: Instalar Dependências Principais

```bash
# Frontend
pnpm add react react-dom

# Backend
pnpm add express

# Type-safety
pnpm add -D typescript @types/node @types/react

# Build tools
pnpm add -D vite @vitejs/plugin-react

# Styling
pnpm add tailwindcss postcss autoprefixer
```

#### Passo 1.4: Configurar TypeScript

Criar `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "resolveJsonModule": true,
    "moduleResolution": "bundler",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./client/src/*"]
    }
  }
}
```

#### Passo 1.5: Configurar Vite

Criar `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './client/src'),
    },
  },
})
```

### Fase 2: Estrutura de Diretórios

#### Passo 2.1: Criar Estrutura Base

```bash
# Frontend
mkdir -p client/src/{components,pages,contexts,hooks,lib}
mkdir -p client/public

# Backend
mkdir -p server/_core

# Banco de dados
mkdir -p drizzle

# Compartilhado
mkdir -p shared

# Testes
mkdir -p __tests__
```

#### Passo 2.2: Criar Arquivos Iniciais

**client/src/main.tsx:**
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**client/index.html:**
```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FRT Operadora</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## Criando Componentes

### Conceito: O que é um Componente?

Um componente é uma função React que retorna JSX (HTML-like syntax). Componentes são reutilizáveis e podem receber props (propriedades).

```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
}

export default function Button({ label, onClick }: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      {label}
    </button>
  );
}
```

### Passo 3.1: Criar Componente Header

**client/src/components/Header.tsx:**

```typescript
import { Link } from "wouter";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Apresentação", href: "/apresentacao" },
    { label: "Manuais", href: "/manuais" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img src="/frt_logo.webp" alt="FRT" className="h-12" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white border-t px-4 py-4">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
```

**Conceitos Aprendidos:**
- `useState` para gerenciar estado do menu
- Renderização condicional com `{isMenuOpen && ...}`
- Classes Tailwind para responsividade (`hidden md:flex`)
- Componentes de ícones (lucide-react)

### Passo 3.2: Criar Componente Footer

**client/src/components/Footer.tsx:**

```typescript
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Seções do footer */}
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center">
          <p>© {currentYear} FRT Operadora</p>
        </div>
      </div>
    </footer>
  );
}
```

**Conceitos Aprendidos:**
- Grid responsivo com `grid-cols-1 md:grid-cols-3`
- Uso de `new Date()` para obter ano dinâmico
- Estrutura semântica com `<footer>`

---

## Criando Páginas

### Conceito: Páginas vs Componentes

**Componentes:** Pequenas unidades reutilizáveis (Button, Card, Input)  
**Páginas:** Componentes maiores que representam rotas completas (Home, Sobre, Contato)

### Passo 4.1: Criar Página Home

**client/src/pages/Home.tsx:**

```typescript
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold mb-6">
            O Destino de Experiências Inesquecíveis
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Com mais de 20 anos no mercado do turismo...
          </p>
          <div className="flex gap-4">
            <Link href="/apresentacao">
              <Button>Conhecer a FRT</Button>
            </Link>
            <Link href="/manuais">
              <Button variant="outline">Acessar Manuais</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Por que escolher a FRT?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature Cards */}
          </div>
        </div>
      </section>
    </div>
  );
}
```

**Conceitos Aprendidos:**
- Estrutura de página com múltiplas seções
- Gradientes com `bg-gradient-to-r`
- Grid responsivo
- Componentes Link do wouter

### Passo 4.2: Configurar Roteamento

**client/src/App.tsx:**

```typescript
import { Route, Switch } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Apresentacao from "@/pages/Apresentacao";
import Manuais from "@/pages/Manuais";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/apresentacao" component={Apresentacao} />
          <Route path="/manuais" component={Manuais} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}
```

**Conceitos Aprendidos:**
- Roteamento com wouter
- Layout wrapper para Header/Footer
- Estrutura flexbox para layout vertical

---

## Estilização com Tailwind

### Conceito: Utility-First CSS

Em vez de escrever CSS customizado, Tailwind fornece classes utilitárias:

```tsx
// ❌ CSS tradicional
<div style={{ backgroundColor: 'blue', padding: '16px' }}>

// ✅ Tailwind
<div className="bg-blue-600 p-4">
```

### Guia de Classes Comuns

| Propriedade | Exemplos |
|------------|----------|
| Cores | `bg-blue-600`, `text-white`, `border-gray-200` |
| Espaçamento | `p-4` (padding), `m-4` (margin), `gap-8` (gap) |
| Tamanhos | `w-full`, `h-12`, `max-w-4xl` |
| Responsividade | `md:flex`, `lg:grid-cols-3`, `sm:text-lg` |
| Efeitos | `hover:bg-blue-700`, `shadow-lg`, `rounded-lg` |

### Passo 5.1: Configurar Tailwind

**tailwind.config.ts:**

```typescript
import type { Config } from 'tailwindcss'

export default {
  content: [
    "./client/index.html",
    "./client/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0066cc',
        secondary: '#f0f0f0',
      },
    },
  },
  plugins: [],
} satisfies Config
```

**client/src/index.css:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-white text-gray-900;
  }
}
```

---

## Integração com Banco de Dados

### Conceito: ORM (Object-Relational Mapping)

Um ORM permite trabalhar com banco de dados usando código TypeScript em vez de SQL puro.

```typescript
// ❌ SQL puro
const users = await db.query("SELECT * FROM users WHERE id = ?", [1]);

// ✅ Drizzle ORM
const users = await db.select().from(users).where(eq(users.id, 1));
```

### Passo 6.1: Definir Schema

**drizzle/schema.ts:**

```typescript
import { int, varchar, text, timestamp, mysqlTable } from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 255 }),
  email: varchar('email', { length: 255 }).unique(),
  createdAt: timestamp('createdAt').defaultNow(),
});

export type User = typeof users.$inferSelect;
```

### Passo 6.2: Criar Helpers de Banco de Dados

**server/db.ts:**

```typescript
import { drizzle } from 'drizzle-orm/mysql2';
import { eq } from 'drizzle-orm';
import { users } from '../drizzle/schema';

const db = drizzle(process.env.DATABASE_URL!);

export async function getUser(id: number) {
  return await db.select().from(users).where(eq(users.id, id));
}

export async function createUser(name: string, email: string) {
  return await db.insert(users).values({ name, email });
}
```

---

## Criando Testes

### Conceito: Por que Testar?

Testes garantem que seu código funciona como esperado e evitam regressões.

```typescript
// ❌ Sem testes - você não sabe se funciona
function sum(a, b) {
  return a + b;
}

// ✅ Com testes - você sabe que funciona
describe('sum', () => {
  it('deve somar dois números', () => {
    expect(sum(2, 3)).toBe(5);
  });
});
```

### Passo 7.1: Instalar Vitest

```bash
pnpm add -D vitest
```

### Passo 7.2: Criar Teste Simples

**client/src/pages/Home.test.ts:**

```typescript
import { describe, expect, it } from 'vitest';

describe('Home Page', () => {
  it('deve ter título correto', () => {
    const title = 'O Destino de Experiências Inesquecíveis';
    expect(title).toBeDefined();
    expect(title).toContain('Destino');
  });

  it('deve ter features', () => {
    const features = ['Destinos Globais', 'Atendimento', 'Tecnologia'];
    expect(features).toHaveLength(3);
  });
});
```

### Passo 7.3: Executar Testes

```bash
pnpm test
pnpm test --watch
```

---

## Publicação no GitHub

### Passo 8.1: Inicializar Repositório Git

```bash
cd frt_landing_page
git init
git add .
git commit -m "Initial commit: FRT Operadora Landing Page"
```

### Passo 8.2: Criar Repositório no GitHub

1. Acesse [github.com/new](https://github.com/new)
2. Nome: `frt_landing_page`
3. Descrição: "Landing page profissional para FRT Operadora"
4. Clique em "Create repository"

### Passo 8.3: Fazer Push para GitHub

```bash
git remote add origin https://github.com/seu-usuario/frt_landing_page.git
git branch -M main
git push -u origin main
```

### Passo 8.4: Adicionar README.md

**README.md:**

```markdown
# FRT Operadora Landing Page

Landing page profissional para a FRT Operadora com informações institucionais e manuais para novos funcionários.

## Tecnologias

- React 19
- Tailwind CSS 4
- Express 4
- tRPC 11
- MySQL
- Drizzle ORM

## Instalação

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

## Testes

\`\`\`bash
pnpm test
\`\`\`

## Deploy

\`\`\`bash
pnpm build
pnpm start
\`\`\`

## Documentação

- [Documentação Técnica](./TECHNICAL_DOCUMENTATION.md)
- [Guia de Aprendizado](./LEARNING_GUIDE.md)
```

---

## Próximos Passos

Após completar este guia, você pode:

1. **Adicionar Mais Páginas** - Crie novas rotas e páginas
2. **Integrar com APIs** - Conecte com serviços externos
3. **Melhorar Design** - Use componentes shadcn/ui
4. **Adicionar Autenticação** - Implemente login de usuários
5. **Deploy em Produção** - Publique seu site

---

## Recursos Adicionais

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [tRPC Guide](https://trpc.io/docs)
- [Drizzle ORM](https://orm.drizzle.team)
- [Vitest](https://vitest.dev)

---

**Última Atualização:** Novembro 2025  
**Mantido por:** Manus AI
