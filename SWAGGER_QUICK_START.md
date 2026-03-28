# 🚀 Guia Rápido - Swagger

Documentação interativa da API em apenas 3 passos!

## 📦 Instalação

Na pasta `backend/`:

```bash
npm install
```

## ▶️ Executar

```bash
npm start
```

## 📖 Acessar Swagger UI

Abra no navegador:

```
http://localhost:3000/api-docs
```

---

## 🧪 Testando na Interface Swagger

### 1. Listar Tarefas (GET)

1. Clique em **GET /tasks**
2. Clique em **"Try it out"**
3. Clique em **"Execute"**
4. Veja a resposta

### 2. Criar Tarefa (POST)

1. Clique em **POST /tasks**
2. Clique em **"Try it out"**
3. Modifique o JSON:
```json
{
  "title": "Minha tarefa"
}
```
4. Clique em **"Execute"**

### 3. Atualizar Tarefa (PUT)

1. Clique em **PUT /tasks/{id}**
2. Clique em **"Try it out"**
3. ID: `1`
4. Body:
```json
{
  "completed": true
}
```
5. Clique em **"Execute"**

### 4. Deletar Tarefa (DELETE)

1. Clique em **DELETE /tasks/{id}**
2. ID: `1`
3. Clique em **"Execute"**

---

## 📥 Importar no Postman

1. Abra Postman
2. **Import** → Cole URL: `http://localhost:3000/swagger.json`
3. Clique em **Import**

---

## 📄 Arquivos Swagger

- `swagger.yaml` - Definição em YAML (legível)
- `swagger.json` - Definição em JSON (compatível com ferramentas)
- `swagger.js` - Configuração do Node.js

---

Pronto! Agora você tem documentação interativa! 🎉

Para mais detalhes, veja [SWAGGER_GUIDE_PT_BR.md](SWAGGER_GUIDE_PT_BR.md)
