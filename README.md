## Requisitos

* Docker ou Node 22.15

Duplicar o arquivo ".env.example" e renomear para ".env".<br>
Alterar no arquivo .env as credenciais do banco de dados<br>

## Como rodar o projeto com Docker

### Buildar a imagem do docker 
docker build -t my-movies-front .


### Subir container 
docker run -d -p 3000:3000 --name my-movies-front-container my-movies-front


## Como rodar o projeto sem Docker

Instalar Dependencias: 
- npm i

Rodar o projeto
- npm run dev

## Login user teste
Login: teste@hotmail.com
Senha: senha123

## Filmes para cadastrar:
Criei um botao adicionar Lista de Filmes de Exemplo para facilitar testes 