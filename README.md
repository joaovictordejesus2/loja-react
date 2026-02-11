# João Victor de Jesus Augusto PD015 
# 🛒 Loja Virtual em React, Loja Desenvolve

Uma aplicação de **Loja Virtual** desenvolvida em **React** com foco em front-end e API.
---

## 📸 Início


---

## 🚀 Funcionalidades

* 📦 Listagem de produtos via API
* 🔍 Busca de produtos com debounce
* 🗂️ Filtro por categorias
* 📄 Paginação de produtos
* 🛍️ Carrinho de compras:

  * Adicionar e remover itens
  * Alterar quantidade
  * Cálculo automático do total
* 🌙 Modo escuro (Dark Mode) com persistência no Armazenamento Local
* 🔁 Navegação entre páginas com React Router
* ✨ Animações simples com CSS
* 📱 Interface responsiva 

---

## 🧱 Tecnologias Utilizadas

* ⚛️ React
* 🌐 React Router DOM
* 🧠 Context API
* 🎨 CSS
* 📡 Consumo de API REST
* ⚡ Vite

---

## 📁 Estrutura do Projeto

```
src/
 ├── components/
 │   ├── Header.jsx
 │   ├── ProductCard.jsx
 │   ├── CategoryFilter.jsx
 │   ├── Pagination.jsx
 │   ├── CartItem.jsx
 │   └── SearchBar.jsx

 ├── pages/
 │   ├── Home.jsx
 │   ├── ProductDetails.jsx
 │   └── Cart.jsx
 │
 ├── context/
 │   ├── CartContext.jsx
 │   └── ThemeContext.jsx
 │
 ├── services/
 │   └── api.js
 │
 ├── App.jsx
 ├── App.css (Padrão Vite + React )
 ├── main.jsx 
 └── index.css
```

---

## 🧠 Conceitos Aplicados

* Componentes no React
* Hooks (`useState`, `useEffect`, `useContext`)
* Context API para estado global (Carrinho e Tema)
* Paginação no front-end
* Filtro e busca com debounce
* Persistência de dados com Armazenamento Local
* Organização de projeto em pastas e responsabilidades

---

## ▶️ Como Rodar o Projeto

### Pré-requisitos

* Node.js instalado
* NPM

### Passos

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
```
2. Acesse a pasta do projeto:
```bash
cd seu-repositorio
```
3. Instale as dependências:
```bash
npm install
```
4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```
5. Abra no navegador:
```
http://localhost:5173
```
*(ou a porta exibida no terminal caso seja diferente)*
---

## 🛒 Fluxo da Aplicação

* **Home**:
  * Carrega os produtos da API
  * Permite buscar por nome
  * Filtra por categoria
  * Navega entre as páginas 

* **Detalhes do Produto**:
  * Exibe informações do produto selecionado

* **Carrinho**:
  * Lista os produtos adicionados
  * Permite remover itens e alterar quantidades
  * Mostra o valor total da compra

---

## 🌙 Tema Escuro (Dark Mode)
O sistema de tema:
* Usa Context API para controle global
* Salva a preferência do usuário no Armazenamento Local
* Aplica a classe `dark` no `html`
* Mantém o tema mesmo após recarregar a página

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com foco em:

* Desenvolvimento React
* Uso de estado global com API
* Consumo de APIs externas
* Simulação de uma loja virtual real

---

## 👨‍💻 Autor

Projeto desenvolvido por João Victor de Jesus Augusto para fins de **estudo e treinamento em React**.
