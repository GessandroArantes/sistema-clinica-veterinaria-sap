# Documentação Técnica — Sistema de Clínica Veterinária (SAEP)

* **Autor:** Gessandro de Paula Arantes
* **Curso / Turma:** Técnico em Desenvolvimento de Sistemas (`HTC-DDS-27`) — SENAI
* **Avaliação:** Projeto Prático SAEP
* **Banco de Dados:** `saep_db`

---

## 1. Visão Geral e Objetivo do Projeto

O **Sistema de Gerenciamento de Clínica Veterinária** é uma aplicação web desenvolvida para informatizar e centralizar o controle operacional de atendimentos veterinários. A solução substitui controles manuais por uma plataforma segura baseada na arquitetura **MVC (Model-View-Controller)**, garantindo integridade relacional dos dados, controle de acesso por sessão autenticada e proteção de informações sensíveis dos tutores em conformidade com a Lei Geral de Proteção de Dados (LGPD).

---

## 2. Stack Tecnológica e Arquitetura MVC

O sistema divide-se entre a camada de servidor e regras de negócio (`server/`), a camada de apresentação dinâmica (`client/views/`) e a camada de persistência relacional (`data/banco.sql`).

| Camada / Componente | Tecnologia / Módulo | Responsabilidade Técnica no Sistema |  
| :--- | :--- | :--- |
| **Back-end / Servidor** | Node.js + Express (`v5.2.1`) | Gerenciamento de rotas HTTP, middlewares de proteção e processamento de requisições. |
| **Template Engine** | EJS (`v5.0.2`) | Renderização dinâmica das páginas HTML no lado do servidor com reaproveitamento de *partials*. |
| **Banco de Dados** | MySQL + `mysql2/promise` | Pool de conexões assíncronas e execução de queries SQL parametrizadas contra *SQL Injection*. |
| **Controle de Sessão** | `express-session` (`v1.19.0`) | Autenticação de funcionários com expiração automática configurada para 30 minutos. |
| **Criptografia (LGPD)** | `crypto` (Nativo Node.js) | Geração de hash unilateral **SHA-256** para CPF e senha dos tutores antes da gravação. |
| **Configuração** | `dotenv` (`v17.4.2`) | Isolamento das credenciais de acesso ao banco e porta de execução em arquivo `.env`. |
| **Front-end / Estilização** | HTML5 + Bootstrap 6 Alpha | Estruturação responsiva das telas, tabelas e formulários. |

---

## 3. Estrutura de Diretórios da Aplicação

```text
SISTEMA-CLINICA-VETERINARIA/
├── client/
│   └── views/
│       ├── agendamentos/
│       │   └── listar.ejs          # Listagem cronológica e reagendamento de consultas
│       ├── partials/
│       │   ├── header.ejs          # Cabeçalho, barra de navegação e status do usuário logado
│       │   └── footer.ejs          # Rodapé institucional e scripts Bootstrap
│       ├── pets/
│       │   ├── cadastrar.ejs       # Formulário de cadastro de pet associado a um tutor
│       │   └── listar.ejs          # Listagem de pets com INNER JOIN do tutor responsável
│       ├── tutores/
│       │   ├── cadastrar.ejs       # Cadastro de tutor com hash SHA-256 em CPF e senha
│       │   ├── editar.ejs          # Atualização cadastral e redefinição opcional de CPF/senha
│       │   └── listar.ejs          # Listagem de tutores, filtro de busca e exclusão
│       ├── erro.ejs                # Tratamento visual padronizado para erros e validações
│       ├── index.ejs               # Painel inicial após autenticação bem-sucedida
│       └── login.ejs               # Formulário de autenticação de funcionários
├── data/
│   └── banco.sql                   # Script DDL/DML de criação e carga inicial do banco saep_db
├── server/
│   ├── config/
│   │   └── db.js                   # Configuração do Pool de conexões MySQL
│   ├── controllers/                # Regras de controle (usuario, tutor, pet, agendamento)
│   ├── models/                     # Consultas SQL e criptografia (usuario, tutor, pet, agendamento)
│   ├── routes/                     # Definição de endpoints Express (usuario, tutor, pet, agendamento)
│   ├── .env                        # Variáveis de ambiente locais
│   ├── package.json                # Dependências e scripts (start / server)
│   └── server.js                   # Inicialização do servidor, sessão e rotas principais
└── README.md                       # Documentação técnica do projeto
```

---

## 4. Anexo 1 — Levantamento de Requisitos e Regras de Negócio

### 4.1 Requisitos Funcionais (RF)

| Código | Requisito | Descrição Funcional Implementada |
| :--- | :--- | :--- |
| **RF01** | Autenticação de Usuários | Permitir login de funcionários cadastrados em `tb_usuarios` por e-mail e senha, iniciando sessão autenticada e redirecionando credenciais inválidas para tela de erro. |
| **RF02** | CRUD Completo de Tutores | Permitir cadastrar, listar, editar e excluir registros de tutores em `tb_tutores`, garantindo remoção em cascata dos vínculos dependentes. |
| **RF03** | Pesquisa Dinâmica de Tutores | Disponibilizar campo de busca na listagem de tutores filtrando registros por nome, e-mail ou telefone via operador SQL `LIKE`. |
| **RF04** | Cadastro e Listagem de Pets | Permitir cadastrar animais (nome, espécie, raça e idade) vinculados obrigatoriamente a um tutor existente e listar os pets exibindo o nome do tutor responsável. |
| **RF05** | Consulta e Reagendamento | Listar agendamentos ordenados por data e hora crescentes com dados do serviço, pet e tutor, permitindo alterar a data do atendimento diretamente na interface. |

### 4.2 Requisitos Não Funcionais (RNF) e Regras de Negócio (RN)

| Código | Classificação | Especificação Técnica |
| :--- | :--- | :--- |
| **RNF01** | Proteção de Dados (LGPD) | Os campos `cpf` e `senha` da tabela `tb_tutores` devem ser armazenados exclusivamente como *hashes* criptográficos **SHA-256** de 64 caracteres. |
| **RNF02** | Expiração de Sessão | A sessão do usuário autenticado possui tempo limite de inatividade de **30 minutos** (`maxAge: 30 * 60 * 1000`), exigindo novo login após expirar. |
| **RNF03** | Arquitetura e Persistência | O sistema deve operar em padrão MVC com Node.js/Express, renderização EJS e banco relacional MySQL com integridade referencial (`FOREIGN KEY`). |
| **RN01** | Controle de Acesso | Nenhuma rota interna (`/`, `/tutores`, `/pets`, `/agendamentos`) pode ser acessada sem sessão ativa validada pelo middleware `verificarAuth`. |
| **RN02** | Vínculo Obrigatório Pet-Tutor | Todo pet cadastrado deve estar associado a um `id_tutor` válido previamente registrado no sistema. |
| **RN03** | Ordenação Cronológica | A agenda da clínica deve exibir os atendimentos ordenados prioritariamente por `data_agendamento ASC` e `hora_agendamento ASC`. |

---

## 5. Modelagem Relacional do Banco de Dados (`saep_db`)

O banco de dados relacional é composto por quatro entidades principais relacionadas por chaves estrangeiras com cláusula `ON DELETE CASCADE`:

| Tabela | Colunas e Tipos | Chaves e Integridade |
| :--- | :--- | :--- |
| `tb_usuarios` | `id_usuario` (INT), `nome` (VARCHAR 100), `email` (VARCHAR 100), `senha` (VARCHAR 255) | **PK:** `id_usuario` (AI)<br>**UNIQUE:** `email` |
| `tb_tutores` | `id_tutor` (INT), `nome` (VARCHAR 100), `cpf` (VARCHAR 255), `telefone` (VARCHAR 20), `email` (VARCHAR 100), `senha` (VARCHAR 255) | **PK:** `id_tutor` (AI)<br>**UNIQUE:** `email` |
| `tb_pets` | `id_pet` (INT), `nome` (VARCHAR 100), `especie` (VARCHAR 50), `raca` (VARCHAR 50), `idade` (INT), `id_tutor` (INT) | **PK:** `id_pet` (AI)<br>**FK:** `id_tutor` → `tb_tutores(id_tutor)` |
| `tb_agendamentos` | `id_agendamento` (INT), `data_agendamento` (DATE), `hora_agendamento` (TIME), `servico` (VARCHAR 100), `id_tutor` (INT), `id_pet` (INT) | **PK:** `id_agendamento` (AI)<br>**FK:** `id_tutor`, `id_pet` |

---

## 6. Mapeamento de Rotas HTTP (Endpoints)

| Método | Rota / Endpoint | Protegida | Ação Executada |
| :--- | :--- | :--- | :--- |
| `GET` | `/login` | Não | Encerra sessão anterior (se existir) e renderiza `login.ejs`. |
| `POST` | `/usuarios/login` | Não | Autentica credenciais no banco e cria sessão com validade de 30 min. |
| `GET` | `/logout` | Não | Destrói a sessão ativa e redireciona para `/login`. |
| `GET` | `/` | Sim | Renderiza o painel principal `index.ejs`. |
| `GET` | `/tutores` | Sim | Lista tutores cadastrados com suporte a filtro `?busca=`. |
| `GET / POST` | `/tutores/cadastrar` | Sim | Exibe formulário e insere novo tutor com CPF e senha em SHA-256. |
| `GET / POST` | `/tutores/editar/:id` | Sim | Carrega dados do tutor selecionado e salva alterações cadastrais. |
| `POST` | `/tutores/deletar/:id` | Sim | Remove o tutor e seus registros dependentes no banco. |
| `GET` | `/pets` | Sim | Lista todos os pets e seus respectivos tutores (`INNER JOIN`). |
| `GET / POST` | `/pets/cadastrar` | Sim | Carrega lista de tutores no `<select>` e cadastra novo pet. |
| `GET` | `/agendamentos` | Sim | Lista agendamentos ordenados por data e hora crescentes. |
| `POST` | `/agendamentos/editar/:id` | Sim | Atualiza o campo `data_agendamento` do atendimento selecionado. |

---

## 7. Guia de Implantação, Execução e Testes

1. **Criação do Banco de Dados:**
   * Abra o MySQL Workbench ou phpMyAdmin (USBWebserver) e execute integralmente o script `data/banco.sql` para criar o banco `saep_db`, as 4 tabelas e a carga inicial de testes.
2. **Configuração do Ambiente:**
   * Certifique-se de que o arquivo `server/.env` contém as credenciais locais:
     ```env
     DB_HOST = localhost
     DB_NAME = saep_db
     DB_USER = root
     DB_PASSWORD = "usbw"
     PORT = 3000
     ```
3. **Inicialização do Servidor:**
   * No terminal, acesse a pasta `server/`, instale os pacotes e inicie a aplicação:
     ```bash
     cd server
     npm install
     npm run server
     ```
4. **Credenciais de Teste:**
   * Acesse `http://localhost:3000` no navegador e autentique-se com um dos usuários iniciais cadastrados:
     * **E-mail:** `ana@clinica.com` | **Senha:** `123456`
     * **E-mail:** `carlos@clinica.com` | **Senha:** `123456`
     * **E-mail:** `beatriz@clinica.com` | **Senha:** `123456`

---

> **Nota de Validação:** Todos os requisitos previstos na avaliação prática SAEP — autenticação com expiração de sessão, CRUD de tutores com busca e criptografia SHA-256, cadastro/listagem de pets com chave estrangeira e listagem ordenada/reagendamento de consultas — encontram-se operacionais e validados.