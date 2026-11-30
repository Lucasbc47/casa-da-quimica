# Casa da Química

Loja virtual de material de laboratório com temática Breaking Bad: frontend em Angular e API RESTful em Spring Boot com banco de dados.
Feito para a matéria de Programação Web (FATEC - ADS).

**Site:** https://lucasbc47.github.io/casa-da-quimica/ (as chamadas à API só funcionam com o backend rodando na máquina)

## Integrantes

| Nome          | RA            |
| ------------- | ------------- |
| Gabriel Rossi | 2040482422003 |
| Lucas Costa   | 2040482422042 |

## Funcionalidades

- Vitrine de produtos com destaque e preço promocional, vindos do banco
- Busca de produtos por nome ou descrição
- Página de detalhe do produto
- Cesta de compras salva no `localStorage`
- Cadastro e login de cliente
- "Esqueci minha senha": gera uma senha temporária e permite criar uma nova
- Finalizar pedido: grava o pedido com os itens, calcula o total e baixa o estoque
- Meus pedidos: histórico do cliente logado

## Estrutura

```
frontend/                 Angular (porta 4200)
  src/app/
    pages/                telas: vitrine, busca, detalhe, cesta, login, cadastro, pedido, pedidos
    components/           pedaços reutilizados: barra de busca, reenvio de senha
    service/              chamadas à API e sessão do cliente
    model/                formato dos dados (mesmos campos do backend)
    shared/               URL da API e tratamento de erros

backend/                  Spring Boot + JPA (porta 8081)
  src/main/java/com/ads/loja/
    model/                entidades (tabelas): Produto, Cliente, Pedido, ItemPedido
    repository/           acesso ao banco (JpaRepository + consultas SQL)
    controller/           rotas da API REST
    config/               carga inicial dos produtos
    dto/                  corpo de requisições que não são tabelas
```

## Como rodar

São dois terminais, um para cada parte.

**1. Backend** (precisa de Java 17 ou mais novo; o Maven vem junto pelo `mvnw`):

```bash
cd backend
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
```

**2. Frontend:**

```bash
cd frontend
npm install
npm start
```

Depois abra `http://localhost:4200/`.

## Banco de dados

Por padrão o backend usa **H2 gravando em arquivo** (`backend/data/`), sem precisar instalar nada. Na primeira execução as tabelas são criadas pelo Hibernate e os 12 produtos são cadastrados automaticamente (`config/CargaInicial.java`).

- **Ver as tabelas:** `http://localhost:8081/h2-console` (JDBC URL `jdbc:h2:file:./data/loja`, usuário `sa`, senha vazia)
- **Zerar o banco:** parar o backend e apagar a pasta `backend/data/`

Também roda com **MySQL** (usuário `root`, senha `123456`; o banco `casadaquimica` é criado sozinho):

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=mysql
```

## API

Base: `http://localhost:8081/api`

| Método | Rota                       | Descrição                                          |
| ------ | -------------------------- | -------------------------------------------------- |
| GET    | `/produto/vitrine`         | Produtos da vitrine (destaques primeiro)           |
| GET    | `/produto/busca/{termo}`   | Busca por nome ou descrição                        |
| GET    | `/produto/{codigo}`        | Detalhe do produto                                 |
| POST   | `/produto`                 | Cadastra produto                                   |
| PUT    | `/produto`                 | Altera produto                                     |
| DELETE | `/produto/{codigo}`        | Remove produto                                     |
| POST   | `/cliente`                 | Cadastro (e-mail repetido retorna 409)             |
| GET    | `/cliente/{codigo}`        | Dados do cliente                                   |
| PUT    | `/cliente`                 | Altera dados do cliente                            |
| DELETE | `/cliente/{codigo}`        | Remove cliente                                     |
| POST   | `/cliente/login`           | Login com e-mail e senha                           |
| PATCH  | `/cliente/resetarSenha`    | Gera a senha temporária `Senha1234`                |
| PATCH  | `/cliente/alterarSenha`    | Troca a senha (`email`, `senhaAtual`, `novaSenha`) |
| POST   | `/pedido`                  | Grava o pedido com os itens                        |
| GET    | `/pedido/{codigo}`         | Detalhe do pedido                                  |
| GET    | `/pedido/cliente/{codigo}` | Pedidos de um cliente                              |
| PUT    | `/pedido`                  | Altera entrega e observação                        |
| DELETE | `/pedido/{codigo}`         | Remove pedido                                      |

A senha nunca volta nas respostas. Os erros vêm com o status HTTP adequado (400, 401, 403, 404, 409) e uma mensagem.

## Build e testes

```bash
cd frontend && npm run build && npm test     # gera frontend/dist/
cd backend && ./mvnw verify                  # testes + jar em backend/target/
```

> **OBS:** algumas práticas são intencionalmente simples por se tratar de um projeto acadêmico (por exemplo, senhas guardadas sem criptografia e sem envio real de e-mail).
