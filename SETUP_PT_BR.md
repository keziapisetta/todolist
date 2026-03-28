# 📝 To-Do List Application - Guia Completo

Uma aplicação full-stack simples de To-Do List, construída com Node.js + Express no backend e HTML + CSS + JavaScript puro no frontend.

## 📋 Estrutura do Projeto

```
todolist/
├── backend/
│   └── server.js          # Express server (API)
├── frontend/
│   ├── index.html         # Página principal
│   ├── script.js          # Lógica JavaScript (Fetch API)
│   └── style.css          # Estilos CSS
└── README.md              # Este arquivo
```

---

## 🚀 Como Executar

### Passo 1: Preparar o Backend

Abra o terminal na pasta `backend/`:

```bash
cd backend
npm init -y
npm install express cors
```

### Passo 2: Iniciar o Servidor Backend

Na pasta `backend/`, execute:

```bash
node server.js
```

Você verá:
```
✅ Server is running on http://localhost:3000
📝 To-Do List API is ready for use!
```

**O servidor está pronto!** Deixe-o rodando no terminal.

### Passo 3: Abrir o Frontend

Em outro terminal, abra a pasta `frontend/` no VS Code ou abra `index.html` em seu navegador:

- Clique duas vezes em `frontend/index.html`
- OU execute um servidor HTTP na pasta frontend (veja opção abaixo)

**Importante:** Se apenas abrir o arquivo HTML diretamente, o Fetch API pode não funcionar em alguns navegadores por restrições de CORS para protocolo `file://`.

#### Opção: Usar Live Server (Recomendado)

Para melhor experiência, use a extensão Live Server do VS Code:

1. Abra a pasta `frontend` no VS Code
2. Clique com botão direito em `index.html`
3. Selecione "Open with Live Server"

Ou na pasta `frontend`, use Python:
```bash
# Python 3
python -m http.server 5500

# Python 2
python -m SimpleHTTPServer 5500
```

Depois acesse: `http://localhost:5500`

---

## 🧪 Testando o Backend

Existem 3 formas de testar as rotas da API:

### Opção 1: Usar Postman (Recomendado para iniciantes)

1. Baixe e instale [Postman](https://www.postman.com/downloads/)
2. Verifique se o servidor está rodando em `http://localhost:3000`

#### Teste GET - Buscar todas as tarefas

- Método: **GET**
- URL: `http://localhost:3000/tasks`
- Clique em "Send"

**Resposta esperada (primeira vez):**
```json
[]
```

#### Teste POST - Criar uma nova tarefa

- Método: **POST**
- URL: `http://localhost:3000/tasks`
- Na aba "Body", selecione "raw" e escolha "JSON"
- Cole:

```json
{
  "title": "Learn JavaScript"
}
```

- Clique em "Send"

**Resposta esperada:**
```json
{
  "id": 1,
  "title": "Learn JavaScript",
  "completed": false
}
```

#### Teste PUT - Atualizar uma tarefa

- Método: **PUT**
- URL: `http://localhost:3000/tasks/1` (substitua 1 pelo ID da tarefa)
- Na aba "Body", selecione "raw" e escolha "JSON"
- Cole:

```json
{
  "completed": true
}
```

- Clique em "Send"

**Resposta esperada:**
```json
{
  "id": 1,
  "title": "Learn JavaScript",
  "completed": true
}
```

#### Teste DELETE - Deletar uma tarefa

- Método: **DELETE**
- URL: `http://localhost:3000/tasks/1`
- Clique em "Send"

**Resposta esperada:**
```json
{
  "message": "Task deleted successfully"
}
```

---

### Opção 2: Usar cURL (Terminal)

Se você tem cURL instalado, execute esses comandos no terminal:

#### GET - Buscar todas as tarefas
```bash
curl http://localhost:3000/tasks
```

#### POST - Criar tarefa
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Learn Node.js\"}"
```

#### PUT - Marcar como concluída
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d "{\"completed\":true}"
```

#### DELETE - Deletar tarefa
```bash
curl -X DELETE http://localhost:3000/tasks/1
```

---

### Opção 3: Usar o Console do Navegador

Abra o navegador na página do frontend e no Console (F12):

```javascript
// GET - Buscar todas as tarefas
fetch('http://localhost:3000/tasks').then(r => r.json()).then(d => console.log(d))

// POST - Criar tarefa
fetch('http://localhost:3000/tasks', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({title: 'New Task'})
}).then(r => r.json()).then(d => console.log(d))

// PUT - Atualizar tarefa
fetch('http://localhost:3000/tasks/1', {
  method: 'PUT',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({completed: true})
}).then(r => r.json()).then(d => console.log(d))

// DELETE - Deletar tarefa
fetch('http://localhost:3000/tasks/1', {method: 'DELETE'})
  .then(r => r.json()).then(d => console.log(d))
```

---

## 📖 Entendendo o Código

### Backend (server.js)

- **GET /tasks**: Retorna todas as tarefas (status 200)
- **POST /tasks**: Cria nova tarefa com ID automático (status 201)
- **PUT /tasks/:id**: Atualiza título ou status `completed` (status 200)
- **DELETE /tasks/:id**: Remove uma tarefa (status 200)
- **CORS habilitado**: Permite que o frontend se comunique com o backend
- **Dados em memória**: Tarefas são armazenadas em um array JavaScript

### Frontend (script.js)

- **loadTasks()**: Busca todas as tarefas ao carregar a página
- **addTask()**: Cria nova tarefa via POST
- **toggleTask()**: Marca/desmarcar como concluída via PUT
- **deleteTask()**: Remove tarefa via DELETE
- **renderTasks()**: Atualiza a interface sem recarregar a página
- **escapeHtml()**: Previne ataques XSS escapando HTML

### Formulário de Dados (JSON)

Toda tarefa tem 3 campos:

```json
{
  "id": 1,
  "title": "Learn Express.js",
  "completed": false
}
```

---

## 🎯 Fluxo da Aplicação

1. **Página carrega** → `loadTasks()` executa GET `/tasks`
2. **Usuário digita título** → `addTask()` executa POST `/tasks`
3. **Usuário clica no checkbox** → `toggleTask()` executa PUT `/tasks/:id`
4. **Usuário clica 🗑️** → `deleteTask()` executa DELETE `/tasks/:id`
5. **Após cada ação** → `loadTasks()` recarrega a lista sem refresh

---

## 💡 Explicação dos Conceitos para Iniciantes

### O que é Express?
Express é um framework JavaScript para criar servidores web. Ele facilita criar rotas (endpoints) da API.

### O que é CORS?
CORS (Cross-Origin Resource Sharing) permite que seu frontend (em um domínio/porta diferente) se comunique com seu backend.

### O que é Fetch API?
É a forma moderna de fazer requisições HTTP no JavaScript. Substitui o antigo `XMLHttpRequest`.

### Por que usar JSON?
JSON é um formato leve e fácil de ler. Servidor e cliente trocam dados em JSON.

### O que é async/await?
Permite que o código espere uma resposta do servidor sem "travar" a interface.

---

## ⚠️ Boas Práticas Implementadas

✅ **Validação**: Verifica título vazio antes de criar tarefa
✅ **Proteção XSS**: Escapa HTML para evitar ataques
✅ **Status HTTP corretos**: 200, 201, 404
✅ **Tratamento de erros**: Try/catch em requisições
✅ **Documentação**: Comentários no código explicando cada seção
✅ **UX**: Confirmação antes de deletar, feedback visual ao completar

---

## 🔧 Troubleshooting

### "Cannot GET /tasks" no navegador
- **Problema**: Você tentou acessar a URL da API no navegador.
- **Solução**: Use Postman, cURL ou acesse `index.html` do frontend.

### "CORS error" ou "Failed to fetch"
- **Problema**: Frontend e backend não conseguem se comunicar.
- **Verificar**:
  - Backend está rodando em `http://localhost:3000`?
  - Frontend está acessando `http://localhost:3000/tasks` (não `file://`)?
  - CORS está habilitado no servidor?

### "Port 3000 already in use"
- **Problema**: Outra aplicação já usa a porta 3000.
- **Solução**: Mude a porta no `server.js` (linha ~108) e no `script.js` (linha ~3)

---

## 🎓 Próximos Passos para Aprender Mais

1. **Adicione um banco de dados** (MongoDB, SQLite)
2. **Use autenticação** (Login/Signup)
3. **Implemente categorias** para tarefas
4. **Adicione prioridades** (Alta, Média, Baixa)
5. **Estude React ou Vue** para frontend mais avançado

---

Divirta-se! 🚀

