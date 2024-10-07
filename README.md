
# Documentação do Projeto API

## Pré-requisitos
- Docker e Docker Compose instalados na sua máquina.

## Instruções para rodar o projeto

### 1. Clonar o repositório
Faça o clone do repositório do projeto para sua máquina local:

```bash
git clone git@gitlab.com:cienciadacomputacao/unoagroti-groundrecommendation-backend.git
```

### 2. Configurar o arquivo `.env`
Crie um arquivo `.env` na raiz do projeto, cole o conteúdo existente no arquivo [.env_sample](./.env_sample) e configure as variáveis de ambiente de acordo com o necessário

### 3. Rodar o projeto com Docker Compose

Para rodar o projeto, basta usar o Docker Compose. Execute o seguinte comando no diretório raiz do projeto:

```bash
docker compose up 
```

Isso irá criar e rodar os containers necessários para o projeto, incluindo a aplicação Node.js e o banco de dados.

### 4. Acessar a API

Depois que o Docker Compose estiver rodando, a API estará disponível no endereço:

```
http://localhost:<PORT>
```

## Utilização da API

### 1. Criar um novo usuário

Para utilizar as demais rotas protegidas, primeiro é necessário criar um usuário. Para isso, faça uma requisição POST para a rota `/create` com os seguintes dados:

**Endpoint**: `/create`  
**Método**: `POST`

**Body**:
```json
{
    "email": "email@example.com",
    "username": "meuusername",
    "password": "minhasenha",
    "name": "Nome Completo"
}
```

### 2. Autenticar e obter o token JWT

Após a criação do usuário, faça uma requisição para a rota de login para obter o token JWT.

**Endpoint**: `/login`  
**Método**: `POST`

**Body**:
```json
// Você pode optar por enviar o username ou email, senha é obrigatória
{
    "email": "email@example.com",
    "username": "meuusername",
    "password": "minhasenha"
}
```

Se o login for bem-sucedido, você receberá uma resposta contendo o token JWT:

**Resposta**:
```json
{
    "type": "success",
    "message": "Login successful",
    "data": {
        "token": "seu-token-jwt-aqui",
        "user": {
            "username": "meuusername",
            "email": "email@example.com"
        }
    }
}
```

### 3. Acessar rotas protegidas

Após receber o token JWT, você poderá acessar as rotas protegidas da API. Para isso, adicione o token no cabeçalho da requisição:

**Cabeçalho**:
```
Authorization: Bearer <seu-token-jwt>
```

Exemplo de uso em uma requisição `GET` para uma rota protegida:

```bash
curl -H "Authorization: Bearer <seu-token-jwt>" http://localhost:<PORT>/sample
```