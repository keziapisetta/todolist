# 📡 API Documentation - To-Do List

Documentação completa de todas as rotas da API com exemplos de requisição e resposta.

---

## 📊 Base URL

```
http://localhost:3000
```

---

## 🔧 Endpoints da API

### 1️⃣ GET /tasks

**Descrição**: Recupera todas as tarefas

**Requisição**:
```
GET http://localhost:3000/tasks
```

**cURL**:
```bash
curl http://localhost:3000/tasks
```

**Resposta (Status 200 - OK)**:
```json
[
  {
    "id": 1,
    "title": "Learn JavaScript",
    "completed": false
  },
  {
    "id": 2,
    "title": "Build a To-Do App",
    "completed": true
  }
]
```

**Sem tarefas (Array vazio)**:
```json
[]
```

---

### 2️⃣ POST /tasks

**Descrição**: Cria uma nova tarefa

**Requisição**:
```
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": "Learn Node.js"
}
```

**cURL**:
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Learn Node.js\"}"
```

**JavaScript Fetch**:
```javascript
fetch('http://localhost:3000/tasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    title: 'Learn Node.js'
  })
})
.then(response => response.json())
.then(data => console.log(data))
```

**Resposta (Status 201 - Created)**:
```json
{
  "id": 3,
  "title": "Learn Node.js",
  "completed": false
}
```

**Erro - Título vazio (Status 400 - Bad Request)**:
```
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": ""
}
```

**Resposta de erro**:
```json
{
  "error": "Title is required"
}
```

---

### 3️⃣ PUT /tasks/:id

**Descrição**: Atualiza uma tarefa (título ou status)

#### Exemplo 1: Marcar como concluída

**Requisição**:
```
PUT http://localhost:3000/tasks/1
Content-Type: application/json

{
  "completed": true
}
```

**cURL**:
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d "{\"completed\":true}"
```

**JavaScript Fetch**:
```javascript
fetch('http://localhost:3000/tasks/1', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    completed: true
  })
})
.then(response => response.json())
.then(data => console.log(data))
```

**Resposta (Status 200 - OK)**:
```json
{
  "id": 1,
  "title": "Learn JavaScript",
  "completed": true
}
```

#### Exemplo 2: Atualizar título

**Requisição**:
```
PUT http://localhost:3000/tasks/1
Content-Type: application/json

{
  "title": "Learn Advanced JavaScript"
}
```

**cURL**:
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Learn Advanced JavaScript\"}"
```

**Resposta (Status 200 - OK)**:
```json
{
  "id": 1,
  "title": "Learn Advanced JavaScript",
  "completed": false
}
```

#### Exemplo 3: Atualizar título E status

**Requisição**:
```
PUT http://localhost:3000/tasks/2
Content-Type: application/json

{
  "title": "Complete To-Do App",
  "completed": true
}
```

**cURL**:
```bash
curl -X PUT http://localhost:3000/tasks/2 \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Complete To-Do App\",\"completed\":true}"
```

**Resposta (Status 200 - OK)**:
```json
{
  "id": 2,
  "title": "Complete To-Do App",
  "completed": true
}
```

**Erro - Tarefa não encontrada (Status 404 - Not Found)**:
```
PUT http://localhost:3000/tasks/999
```

**Resposta de erro**:
```json
{
  "error": "Task not found"
}
```

---

### 4️⃣ DELETE /tasks/:id

**Descrição**: Deleta uma tarefa

**Requisição**:
```
DELETE http://localhost:3000/tasks/1
```

**cURL**:
```bash
curl -X DELETE http://localhost:3000/tasks/1
```

**JavaScript Fetch**:
```javascript
fetch('http://localhost:3000/tasks/1', {
  method: 'DELETE'
})
.then(response => response.json())
.then(data => console.log(data))
```

**Resposta (Status 200 - OK)**:
```json
{
  "message": "Task deleted successfully"
}
```

**Erro - Tarefa não encontrada (Status 404 - Not Found)**:
```
DELETE http://localhost:3000/tasks/999
```

**Resposta de erro**:
```json
{
  "error": "Task not found"
}
```

---

## 📋 Status HTTP Explicados

| Código | Significado | Quando acontece |
|--------|-------------|-----------------|
| **200** | OK | GET bem-sucedido, PUT bem-sucedido, DELETE bem-sucedido |
| **201** | Created | POST bem-sucedido (nova tarefa criada) |
| **400** | Bad Request | Dados inválidos (ex: título vazio) |
| **404** | Not Found | Tarefa inexistente (PUT/DELETE com ID inválido) |

---

## 🧪 Script de Teste Completo

Copie e execute essa sequência em um arquivo `.js` ou no console do navegador:

```javascript
const API = 'http://localhost:3000/tasks';

// 1. Listar todas as tarefas
console.log('=== GET /tasks ===');
fetch(API)
  .then(r => r.json())
  .then(d => console.log('Tarefas atuais:', d));

// 2. Criar primeira tarefa
console.log('\n=== POST /tasks (primeira) ===');
fetch(API, {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({title: 'Learn JavaScript'})
})
.then(r => r.json())
.then(d => console.log('Tarefa criada:', d));

// 3. Criar segunda tarefa
setTimeout(() => {
  console.log('\n=== POST /tasks (segunda) ===');
  fetch(API, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({title: 'Build To-Do App'})
  })
  .then(r => r.json())
  .then(d => console.log('Tarefa criada:', d));
}, 500);

// 4. Atualizar primeira tarefa
setTimeout(() => {
  console.log('\n=== PUT /tasks/1 ===');
  fetch(`${API}/1`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({completed: true})
  })
  .then(r => r.json())
  .then(d => console.log('Tarefa atualizada:', d));
}, 1000);

// 5. Listar novamente
setTimeout(() => {
  console.log('\n=== GET /tasks (final) ===');
  fetch(API)
    .then(r => r.json())
    .then(d => console.log('Tarefas finais:', d));
}, 1500);

// 6. Deletar primeira tarefa
setTimeout(() => {
  console.log('\n=== DELETE /tasks/1 ===');
  fetch(`${API}/1`, {method: 'DELETE'})
    .then(r => r.json())
    .then(d => console.log('Resultado:', d));
}, 2000);
```

---

## 🔍 Como Testar com Postman

1. **Abra Postman**
2. **Clique em "+" para criar nova requisição**
3. **Configure:**
   - Method: `GET` / `POST` / `PUT` / `DELETE`
   - URL: `http://localhost:3000/tasks` ou `http://localhost:3000/tasks/1`
   - Headers (para POST/PUT): `Content-Type: application/json`
   - Body (para POST/PUT): Cole o JSON do corpo

4. **Clique "Send"**
5. **Veja a resposta abaixo**

---

## 🚀 Dicas

💡 **Sempre teste GET primeiro** para ver o estado atual
💡 **Use IDs baixos** como 1, 2, 3 para teste manual
💡 **Verifique o Status Code** (verde = sucesso, vermelho = erro)
💡 **Abra o Console do navegador (F12)** para ver erros de CORS

