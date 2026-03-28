# 🐝 Swagger - Documentação da API

Integração de Swagger UI para documentação interativa da API To-Do List.

## 📖 O que é Swagger?

**Swagger** (agora chamado **OpenAPI**) é um padrão para documentar APIs REST de forma padronizada e interativa. Permite:

✅ Visualizar todos os endpoints da API
✅ Testar endpoints diretamente na interface
✅ Ver exemplos de requisição e resposta
✅ Acessar documentação gerada automaticamente

---

## 🚀 Instalação e Configuração

### Passo 1: Instalar Dependências

Na pasta `backend/`, execute:

```bash
npm install swagger-ui-express swagger-jsdoc yaml
```

Ou atualize as dependências existentes:

```bash
npm install
```

### Passo 2: Reiniciar o Servidor

```bash
npm start
```

Você verá:
```
✅ Server is running on http://localhost:3000
📝 To-Do List API is ready for use!
📖 Swagger documentation: http://localhost:3000/api-docs
```

### Passo 3: Acessar Swagger UI

Abra em seu navegador:

```
http://localhost:3000/api-docs
```

---

## 📚 Usando Swagger UI

### Interface

A página de Swagger mostra:

1. **Header**: Informações sobre a API (versão, descrição)
2. **Tags**: Organização de endpoints
3. **Endpoints**: Lista de rotas (GET, POST, PUT, DELETE)
4. **Detalhes**: Descrição, parâmetros, respostas

### Testando Endpoints

#### 1. GET /tasks (Listar tarefas)

1. Clique em **GET /tasks**
2. O painel se expande mostrando detalhes
3. Clique em **Try it out**
4. Clique em **Execute**
5. Veja a **Response** abaixo

#### 2. POST /tasks (Criar tarefa)

1. Clique em **POST /tasks**
2. Clique em **Try it out**
3. No campo **Request body**, modifique o JSON:

```json
{
  "title": "Minha nova tarefa"
}
```

4. Clique em **Execute**
5. Veja a resposta com `Status: 201 Created`

#### 3. PUT /tasks/{id} (Atualizar tarefa)

1. Clique em **PUT /tasks/{id}**
2. Clique em **Try it out**
3. No campo **id**, entre o ID (ex: 1)
4. No campo **Request body**:

```json
{
  "completed": true
}
```

5. Clique em **Execute**

#### 4. DELETE /tasks/{id} (Deletar tarefa)

1. Clique em **DELETE /tasks/{id}**
2. Clique em **Try it out**
3. No campo **id**, entre o ID (ex: 1)
4. Clique em **Execute**

---

## 📄 Arquivos Swagger

### swagger.yaml (OpenAPI Spec)

Arquivo principal com definição completa da API em formato YAML:

- Informações gerais (título, versão, descrição)
- Servidores
- Endpoints (paths)
- Parâmetros de entrada
- Respostas esperadas
- Schemas de dados

**Localização**: `backend/swagger.yaml`

### swagger.js (Configuração JSDoc)

Arquivo que carrega a definição Swagger:

**Localização**: `backend/swagger.js`

### Integration no server.js

O arquivo `server.js` integra o Swagger:

```javascript
const swaggerUi = require('swagger-ui-express');
const yaml = require('yaml');

// Carrega arquivo YAML
const swaggerFile = fs.readFileSync('./swagger.yaml', 'utf8');
const swaggerDoc = yaml.parse(swaggerFile);

// Setup Swagger UI na rota /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

// Serve swagger.json para ferramentas externas
app.get('/swagger.json', (req, res) => {
  res.send(JSON.stringify(swaggerDoc));
});
```

---

## 🔗 URLs Úteis

| URL | Descrição |
|-----|-----------|
| `http://localhost:3000/api-docs` | Swagger UI (Interface visual) |
| `http://localhost:3000/swagger.json` | Arquivo OpenAPI em JSON (para ferramentas externas) |

---

## 🛠️ Usando Swagger em Ferramentas Externas

### Postman

1. Abra Postman
2. Clique em **Import**
3. Cole a URL: `http://localhost:3000/swagger.json`
4. Clique em **Continue**
5. Importe a coleção

Agora você tem todos os endpoints do Swagger importados no Postman!

### Insomnia

1. Abra Insomnia
2. Clique em **Create** → **Request collection from URL**
3. Cole: `http://localhost:3000/swagger.json`
4. Clique em **Fetch and Import**

---

## 📋 Estrutura do swagger.yaml

```yaml
openapi: 3.0.0                    # Versão OpenAPI
info:                              # Informações gerais
  title: To-Do List API
  version: 1.0.0
  description: Descrição da API

servers:                           # Servidores disponíveis
  - url: http://localhost:3000

paths:                             # Todos os endpoints
  /tasks:
    get:                           # Operação GET
      summary: Listar tarefas
      responses:                   # Respostas possíveis
        '200':
          description: Sucesso
    post:                          # Operação POST
      summary: Criar tarefa
      parameters: [...]            # Parâmetros e body
      responses: [...]

components:                        # Definições reutilizáveis
  schemas:                         # Modelos de dados
    Task:
      type: object
      properties:
        id: integer
        title: string
        completed: boolean
```

---

## ✨ Exemplo de Endpoint Documentado

```yaml
/tasks/{id}:
  put:
    tags:
      - Tasks                      # Categoria
    summary: Atualizar tarefa      # Título curto
    description: Atualiza a tarefa # Descrição completa
    operationId: updateTask        # ID único
    parameters:
      - name: id                   # Parâmetro na URL
        in: path
        required: true
        schema:
          type: integer
    requestBody:                   # Corpo da requisição
      required: true
      content:
        application/json:
          schema:
            type: object
            properties:
              title: string
              completed: boolean
    responses:                     # Respostas possíveis
      '200':
        description: Sucesso
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/Task'
      '404':
        description: Tarefa não encontrada
```

---

## 🎓 Boas Práticas para Documentar APIs

✅ Descreva o que cada endpoint faz
✅ Mostre exemplos de requisição e resposta
✅ Documente todos os status codes possíveis
✅ Inclua validações e restrições
✅ Use descritivos claros em português ou inglês
✅ Atualize a documentação quando mudar a API

---

## 🐛 Troubleshooting

### "Module not found: swagger-ui-express"

Execute:
```bash
npm install
```

### Swagger não carrega em http://localhost:3000/api-docs

- Verifique se o servidor está rodando
- Verifique se `swagger.yaml` está no mesmo diretório que `server.js`
- Verificar erros no terminal

### "ENOENT: no such file or directory './swagger.yaml'"

Execute no diretório correto:
```bash
cd backend
npm start
```

---

## 📚 Próximos Passos

1. **Customize a Swagger** - Adicione mais detalhes e exemplos
2. **Exporte a documentação** - Gere HTML estático para compartilhar
3. **Automação** - Use comentários JSDoc no código para gerar Swagger automaticamente
4. **Validação** - Use ferramentas para validar a especificação OpenAPI

---

Para mais sobre OpenAPI, visite: https://spec.openapis.org/

