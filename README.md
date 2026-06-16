# 🏭 Almoxarifado — Controle de Estoque

Sistema web de controle de estoque de materiais desenvolvido como avaliação prática da disciplina de Desenvolvimento Web (ADS 3º Semestre — Cesumar).

---

## 📋 Sobre o Sistema

O **Almoxarifado** é uma aplicação front-end que permite gerenciar materiais em estoque por meio de uma API REST (MockAPI). O sistema contempla:

- **Cadastro** de novos materiais com nome e quantidade
- **Listagem** de todos os materiais em estoque
- **Baixa de estoque** com validação de quantidade (não permite retirar mais do que o disponível ou valores negativos)
- **Exclusão** de materiais do sistema

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Finalidade |
|------------|------------|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e layout responsivo |
| JavaScript (ES6+) | Lógica de negócio e manipulação do DOM |
| MockAPI | Simulação de API REST (GET, POST, PUT, DELETE) |
| Jest | Testes unitários da função `validarRetirada` |

---

## 📁 Estrutura do Projeto

```
/
├── index.html       # Página principal da aplicação
├── main.js          # Lógica JavaScript (CRUD + validações)
├── style.css        # Estilos da interface
├── package.json     # Dependências e scripts de teste
├── __tests__/       # Testes unitários com Jest
└── README.md        # Documentação do projeto
```

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos

- Navegador moderno (Chrome, Firefox, Edge)
- [Node.js](https://nodejs.org/) instalado (apenas para os testes)

### Executando a aplicação

1. Clone o repositório:
   ```bash
   git clone https://github.com/Universidade-Cesumar/prova-2bi-ads-3sem-vinichaveer-beep.git
   ```

2. Acesse a pasta do projeto:
   ```bash
   cd prova-2bi-ads-3sem-vinichaveer-beep
   ```

3. Abra o arquivo `index.html` diretamente no navegador:
   ```bash
   # No Linux/Mac
   open index.html

   # Ou simplesmente arraste o arquivo para o navegador
   ```

> **Nota:** a aplicação consome a API hospedada no MockAPI, portanto é necessário conexão com a internet.

### Executando os testes

```bash
npm install
npm test
```

---

## ✅ Funcionalidades e Regras de Negócio

### `validarRetirada(estoqueAtual, quantidadeRetirada)`

Função responsável por validar se uma baixa de estoque é permitida.

- Retorna `true` se a operação for válida
- Retorna `false` se:
  - A quantidade retirada for zero ou negativa
  - A quantidade retirada for maior que o estoque disponível

### Endpoints utilizados

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/materiais` | Lista todos os materiais |
| POST | `/materiais` | Cadastra um novo material |
| PUT | `/materiais/:id` | Atualiza a quantidade (baixa de estoque) |
| DELETE | `/materiais/:id` | Remove um material |

---

## 👤 Autor

Desenvolvido por **vinichaveer** para a avaliação Sprint 2 — 2º Bimestre, ADS 3º Semestre, Cesumar.
