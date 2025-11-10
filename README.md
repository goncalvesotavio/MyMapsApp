# 🗺️ My Maps App

Projeto de mapa interativo desenvolvido em React Native com Expo Router. O aplicativo exibe um mapa do Google Maps e permite ao usuário pesquisar por uma localização, centralizando o mapa no local encontrado.

Utiliza a API de Geocoding do Google para converter o texto da busca em coordenadas e implementa uma UI flutuante para a barra de pesquisa, garantindo uma experiência de usuário moderna e limpa.

---

## ✨ Funcionalidades Principais

* **Visualização de Mapa:** Renderiza o Google Maps nativo (via `react-native-maps`).
* **Barra de Pesquisa Flutuante:** Interface de busca moderna que fica sobreposta ao mapa.
* **Busca por Localização:** Permite ao usuário digitar um endereço ou nome de local.
* **Geocoding:** Converte o texto da busca em coordenadas (latitude/longitude) usando a Google Geocoding API.
* **Animação de Câmera:** Centraliza o mapa de forma suave na localização pesquisada.
* **Gerenciamento Seguro de API Key:** A chave da API do Google não fica exposta no código-fonte, sendo carregada de forma segura através de um arquivo `.env` e do `app.config.js`.

---

## 💻 Tecnologias Utilizadas

* React Native
* Expo (com Expo Router)
* `react-native-maps`
* `@expo/vector-icons`
* `expo-constants`
* `dotenv`
* Google Maps SDK (para Android e iOS)
* Google Geocoding API

---

## 🚀 Orientações Completas: Configuração e Execução

Para executar este projeto, é necessário configurar tanto o ambiente do Google Cloud (para obter a API Key) quanto o ambiente de desenvolvimento local.

### 1. Configuração do Google Cloud

A API do Google Maps requer uma chave válida vinculada a um projeto com faturamento ativado.

1.  **Criar/Acessar Projeto:**
    * Acesse o [Google Cloud Console](https://console.cloud.google.com/).
    * Crie um novo projeto ou selecione um existente.

2.  **Ativar Faturamento:**
    * No menu de navegação, vá para **Faturamento**.
    * Associe uma conta de faturamento ao seu projeto.
    

3.  **Ativar as APIs Necessárias:**
    * No menu de navegação, vá para **APIs e Serviços > Biblioteca**.
    * Pesquise e **ATIVE** as três APIs a seguir:
        * **Maps SDK for Android** (para o mapa funcionar no Android)
        * **Maps SDK for iOS** (para o mapa funcionar no iOS)
        * **Geocoding API** (para a funcionalidade de busca por texto)

4.  **Criar a Chave de API:**
    * Vá para **APIs e Serviços > Credenciais**.
    * Clique em **Criar credenciais > Chave de API**.


---

### 2. Configuração do Ambiente Local

Agora, com a chave em mãos, configure o projeto.

1.  **Clone o repositório**
    ```bash
    git clone https://github.com/goncalvesotavio/MyMapsApp.git
    cd my-maps-app
    ```

2.  **Instale as dependências**
    * Isso instalará `react-native-maps`, `expo-router`, `dotenv`, etc.
    ```bash
    npm install
    ```

---

### 3. Conectando a Chave de API

O projeto está configurado para ler a chave de um arquivo `.env` (que não é enviado ao Git).

1.  **Crie o arquivo `.env`:**
    * Na **raiz** do projeto (mesma pasta do `package.json`), crie um arquivo chamado `.env`.
   

2.  **Adicione sua Chave de API ao arquivo:**
    * Abra o arquivo `.env` e cole a chave que você gerou no Google Cloud, **sem aspas**:
    ```env
    GOOGLE_MAPS_API_KEY=SUA_CHAVE_COMPLETA_VEM_AQUI
    ```
    * *Nota: O `app.config.js` já está configurado para ler esta variável (`process.env.GOOGLE_MAPS_API_KEY`) e injetá-la no build nativo e no runtime do app.*

---

### 4. Executando o Aplicativo

Com as dependências instaladas e a chave configurada, você está pronto para rodar.

1.  **Inicie o servidor de desenvolvimento Expo:**
    ```bash
    npx expo start
    ```

2.  **Abra o aplicativo no seu dispositivo:**
    * **iOS (Emulador):** Pressione `i` no terminal.
    * **Android (Emulador):** Pressione `a` no terminal.
    * **Celular (Expo Go):** Escaneie o QR code exibido no terminal com o aplicativo Expo Go.

O aplicativo deve iniciar, carregar o mapa e a funcionalidade de busca deve estar operacional.