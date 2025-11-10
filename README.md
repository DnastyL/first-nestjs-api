
# API NestJS - CRUD de Usuários em Memória

Este projeto implementa uma API simples usando **NestJS** e **Node.js**, que permite:

- Criar usuários (nome e e-mail)
- Listar todos os usuários
- Consultar um usuário pelo ID
- Excluir um usuário pelo ID

O armazenamento é **em memória**, ou seja, os dados são perdidos ao reiniciar o servidor.

---

##  Tecnologias utilizadas
- Node.js
- NestJS
- TypeScript

---

##  Estrutura do projeto
```
nest-memory-api/
├── package.json
├── tsconfig.json
├── node_modules/
└── src/
    ├── main.ts
    ├── app.module.ts
    └── users/
        ├── users.module.ts
        ├── users.controller.ts
        ├── users.service.ts
        └── user.entity.ts
```

---

##  Como rodar localmente

### 1. Pré-requisitos
- Node.js instalado (versão 16 ou superior)

### 2. Instalar dependências
```bash
npm install
```

### 3. Rodar a aplicação
```bash
npm start
```

A API estará disponível em:
```
http://localhost:3000
```

---

##  Testando a API

### 🔹 Usando PowerShell (Windows)

#### Criar usuário (POST)
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/users" `
-Method Post `
-Body '{"name":"lucas","email":"lucas@email.com"}' `
-ContentType "application/json"
```

#### Listar todos os usuários (GET)
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/users" -Method Get
```

#### Buscar usuário por ID (GET)
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/users/1" -Method Get
```

#### Remover usuário por ID (DELETE)
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/users/1" -Method Delete
```

### 🔹 Usando curl (Linux/macOS)

#### Criar usuário (POST)
```bash
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"lucas","email":"lucas@email.com"}'
```

#### Listar todos os usuários (GET)
```bash
curl http://localhost:3000/users
```

#### Buscar usuário por ID (GET)
```bash
curl http://localhost:3000/users/1
```

#### Remover usuário por ID (DELETE)
```bash
curl -X DELETE http://localhost:3000/users/1
```

---

