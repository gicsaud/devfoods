# 📱 App Delivery de Restaurantes

<img width="388" height="862" alt="image" src="https://github.com/user-attachments/assets/12f14a19-4ad9-44a4-b1c2-dda0c9b14840" />

Este projeto é um aplicativo de **delivery de restaurantes**, desenvolvido em **React Native** utilizando **Expo**.  
Para simular o backend, utilizamos uma **Fake API** com o **json-server**.

---

## 🚀 Tecnologias
- [React Native](https://reactnative.dev/)  
- [Expo](https://expo.dev/)  
- [json-server](https://github.com/typicode/json-server)

---

## ⚙️ Pré-requisitos
Antes de começar, certifique-se de ter instalado:
- [Node.js](https://nodejs.org/) (versão recomendada LTS)  
- [Expo CLI](https://docs.expo.dev/get-started/installation/)  
- [json-server](https://github.com/typicode/json-server)  

---

## ▶️ Rodando o projeto

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   cd seu-repositorio
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o app com Expo**
   ```bash
   npx expo start
   ```

4. **Abra no celular**
   - Baixe o app **Expo Go** (disponível na App Store e Google Play).  
   - Escaneie o QR Code que aparece no terminal ou na página aberta pelo comando acima.

---

## 🌐 Fake API com json-server

O app consome dados de uma Fake API configurada com **json-server**.  
O arquivo `db.json` (na raiz do projeto) contém os dados simulados.

### ▶️ Rodando a Fake API

1. **Instale o json-server (caso não tenha)**
   ```bash
   npm install -g json-server
   ```

2. **Inicie a API**
   ```bash
   json-server --watch db.json --port 3001
   ```

   > A API estará disponível em:  
   > `http://localhost:3001`

3. **Endpoints disponíveis**  
   Exemplo (dependendo da estrutura do `db.json`):  
   - `http://localhost:3001/restaurants`  
   - `http://localhost:3001/orders`

---

## 📖 Observações
- Certifique-se de que o celular/Emulador e o servidor da Fake API estão na **mesma rede**.  
- No código do app, ajuste a URL da API para o IP da sua máquina.  
  Exemplo:
  ```js
  const API_URL = "http://192.168.0.10:3001";
  ```

---

## 🛠️ Funcionalidades
- Listagem de restaurantes.  
- Visualização de detalhes de restaurantes.  
- Criação de pedidos simulados.  
