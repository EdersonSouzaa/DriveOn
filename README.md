# 🚗 DriveOn – Sistema de Locação de Veículos

## 📌 Sobre o Projeto

O **DriveOn** é um sistema web ficticio desenvolvido para **gestão e locação de veículos**, com foco em simplicidade, organização e eficiência. Ele permite que empresas de aluguel de carros controlem sua frota, clientes e contratos de locação de forma centralizada e intuitiva.

Este projeto foi idealizado para aplicação de conhecimentos práticos das ferramentas

---

## 🎯 Objetivo

O objetivo principal do **DriveOn** é:

* Automatizar o processo de locação de veículos
* Facilitar o gerenciamento da frota
* Reduzir erros operacionais
* Melhorar o controle administrativo e financeiro

---

## 👥 Público-Alvo

* Empresas de locação de veículos
* Gestores de frota
* Atendentes administrativos
* Pequenas e médias locadoras

---

## ⚙️ Funcionalidades

### 🚙 Gestão de Veículos

* Cadastro de veículos (modelo, placa, categoria, preço, status)
* Visualização da frota
* Controle de status (Disponível, Alugado, Manutenção)

### 👤 Gestão de Clientes

* Cadastro de clientes
* Armazenamento de dados básicos
* Histórico de locações

### 📄 Gestão de Locações

* Criação de contratos de locação
* Definição do período de aluguel
* Cálculo automático de valores
* Associação entre cliente e veículo

---

## 🚀 Como Rodar e Executar o Sistema

### Pré-requisitos

- Node.js 18+
- Um projeto no [Neon](https://neon.tech) (PostgreSQL na nuvem)

### Passos para Execução

1. **Clone ou baixe o repositório** e navegue até a pasta `DriveOn`.

2. **Instale as dependências do backend e do frontend:**
   ```bash
   npm run install:all
   ```

3. **Configure o banco de dados:**
   - No console do Neon, clique em **Connect** e copie a string de conexão.
   - Copie `backend/.env.example` para `backend/.env` e preencha:
     - `DATABASE_URL`: conexão com pool (host com `-pooler`), usada pela API.
     - `DIRECT_URL`: conexão direta (mesmo host, sem `-pooler`), usada pelas migrations.
     - `AUTH_SECRET`: texto longo e aleatório que assina o login.
     - `ADMIN_CODE`: código exigido para cadastrar administradores.

4. **Rode as migrations e o seed inicial (cria os carros de exemplo):**
   ```bash
   npm run prisma:deploy --prefix backend
   npm run seed
   ```

5. **Suba o backend e o frontend juntos, em modo desenvolvimento:**
   ```bash
   npm run dev
   ```
   - Backend (API): `http://localhost:3001`
   - Frontend (Vite): `http://localhost:3000` (com proxy de `/api` para o backend)

6. **Build de produção:**
   ```bash
   npm run build      # gera frontend/dist
   NODE_ENV=production npm start   # backend serve a API e o frontend buildado na porta 3001
   ```

### Deploy na Vercel

O `vercel.json` publica o frontend e a API (`api/index.js`) no mesmo endereço. Configure no projeto as
variáveis `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET` e `ADMIN_CODE`.

### 📊 Relatórios e Controle

* Listagem de veículos disponíveis e alugados
* Histórico de locações
* Controle básico de faturamento

---

## 🛠️ Tecnologias Utilizadas

### Front-end

* React 18
* Vite
* React Router
* CSS próprio com design tokens (ver `DESIGN_SYSTEM.md`)

### Back-end

* Node.js
* Express
* Prisma ORM

### Banco de Dados

* PostgreSQL (Neon)

## 📂 Estrutura do Projeto

```bash
DriveOn/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── lib/
│   │   └── app.js
│   └── server.js
├── frontend/
│   ├── public/assets/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── pages/
│       │   └── admin/
│       ├── styles/
│       ├── App.jsx
│       └── main.jsx
├── ASSET_SOURCES.md
├── BRAND_GUIDELINES.md
├── DESIGN_SYSTEM.md
├── VISUAL_DIRECTION.md
└── README.md
```

---

## 🖼️ Telas do Sistema

### 🔐 Área Administrativa – Gestão de Veículos

Nesta área, o **administrador** tem controle total sobre a frota de veículos, podendo cadastrar, editar, remover e acompanhar o status de cada carro.

**Funcionalidades do Admin:**

* Cadastro de novos veículos
* Edição de informações (modelo, placa, preço, status)
* Visualização da frota completa
* Controle de disponibilidade e manutenção

📸 *Exemplo de tela – Gestão de Veículos (Admin)*

![Gestão de Veículos - Admin](./imagens_projeto/tela_gerenciar_carros_admin.png)

---

### 👤 Área do Cliente – Visualização e Locação de Veículos

Nesta área, o **cliente** pode visualizar os veículos disponíveis para locação, consultar detalhes e realizar o processo de aluguel de forma simples e intuitiva.

**Funcionalidades do Cliente:**

* Visualização dos veículos disponíveis
* Consulta de detalhes do carro
* Seleção do período de locação
* Solicitação de aluguel

📸 *Exemplo de tela – Lista de Veículos (Cliente)*

![Lista de Veículos - Cliente](./imagens_projeto/tela_gerenciar_carros_cliente2.png)

---

## 🚀 Benefícios do Sistema

* Organização centralizada
* Agilidade nos processos
* Melhor controle da frota
* Facilidade de uso
* Escalável para crescimento futuro

---

## 📌 Status do Projeto

🚧 Em desenvolvimento / Protótipo funcional

---

## 📄 Licença

Este projeto está sob a licença **MIT**.

---

## ✨ Considerações Finais

O **DriveOn** é uma solução moderna para empresas que desejam profissionalizar o processo de locação de veículos, oferecendo controle, praticidade e eficiência em um único sistema.
