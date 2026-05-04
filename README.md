# 📋 TaskFlow — Gerenciador de Tarefas Kanban

Projeto React profissional com board Kanban, drag & drop, filtros e CRUD completo.

---

## ✅ PASSO A PASSO — COMO RODAR NO VS CODE

### ANTES DE TUDO — Instale o Node.js (só na primeira vez)

1. Acesse: https://nodejs.org
2. Baixe a versão **LTS** (a recomendada, botão verde)
3. Instale normalmente (clica em "Next" até o fim)
4. Para confirmar que deu certo, abra o terminal e digite:
   ```
   node -v
   ```
   Deve aparecer algo como: v20.x.x

---

### PASSO 1 — Abrir a pasta no VS Code

1. Extraia o arquivo ZIP do projeto em algum lugar (ex: Área de Trabalho)
2. Abra o **VS Code**
3. Vá em **File > Open Folder**
4. Selecione a pasta **taskflow-kanban**

---

### PASSO 2 — Abrir o terminal no VS Code

- Pressione **Ctrl + `** (acento grave, tecla abaixo do Esc)
- Ou vá em **Terminal > New Terminal** no menu superior

---

### PASSO 3 — Instalar as dependências

No terminal que abriu, digite exatamente isso e pressione **Enter**:

```bash
npm install
```

Aguarde. Vai aparecer um monte de texto baixando pacotes. Quando parar e voltar ao cursor, está pronto.

> ⚠️ Só precisa fazer isso UMA vez por projeto.

---

### PASSO 4 — Rodar o projeto

Ainda no terminal, digite e pressione **Enter**:

```bash
npm run dev
```

Vai aparecer algo assim:
```
  VITE v5.x.x  ready in 300ms

  ➜  Local:   http://localhost:5173/
```

---

### PASSO 5 — Abrir no navegador

Segure **Ctrl** e clique no link **http://localhost:5173/**

OU abra seu navegador e acesse: **http://localhost:5173**

🎉 O projeto vai estar rodando!

---

### PASSO 6 — Parar o servidor

Quando quiser parar, clique no terminal e pressione **Ctrl + C**

---

## 📁 ESTRUTURA DO PROJETO

```
taskflow-kanban/
├── index.html          ← Página principal
├── package.json        ← Configurações e dependências
├── vite.config.js      ← Configuração do Vite
└── src/
    ├── main.jsx        ← Ponto de entrada do React
    └── App.jsx         ← Todo o código do app
```

---

## 🚀 COMO COLOCAR NO GITHUB

### Se ainda não tem Git instalado:
Baixe em: https://git-scm.com/downloads e instale.

### Passos:

**1. Crie um repositório no GitHub**
- Acesse github.com e faça login
- Clique no **+** > **New repository**
- Dê um nome (ex: taskflow-kanban)
- Deixe como **Public**
- **NÃO marque** "Initialize with README"
- Clique em **Create repository**

**2. No terminal do VS Code, rode os comandos abaixo um por um:**

```bash
git init
git add .
git commit -m "feat: projeto kanban completo com React"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/taskflow-kanban.git
git push -u origin main
```

> Substitua SEU_USUARIO pelo seu nome de usuário do GitHub.

---

## ✨ FUNCIONALIDADES DO PROJETO

- ✅ Board Kanban com 3 colunas (A Fazer, Em Andamento, Concluído)
- ✅ Criar, editar e excluir tarefas
- ✅ Arrastar cards entre colunas (Drag & Drop nativo)
- ✅ Prioridades: Alta, Média, Baixa
- ✅ Filtro por prioridade
- ✅ Barra de busca
- ✅ Progresso visual das tarefas
- ✅ Botões de mover tarefa
- ✅ Notificações (toasts)
- ✅ Design profissional dark mode

---

## 🛠 TECNOLOGIAS USADAS

- React 18
- Vite
- JavaScript (ES6+)
- CSS-in-JS (inline styles)
- HTML5 Drag and Drop API

---

Feito com 💜 para portfólio profissional.
