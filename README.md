# Casa da Química

Loja virtual de material de laboratório, feita em Angular, com temática Breaking Bad.

**Site:** https://lucasbc47.github.io/casa-da-quimica/

## Integrantes

| Nome | RA |
|---|---|
| Gabriel Rossi | 2040482422003 |
| Lucas Costa | 2040482422042 |

## Estrutura

```
frontend/   app Angular (deploy no GitHub Pages)
backend/    API Spring Boot (porta 8081)
```

## Funcionalidades

- Vitrine de produtos com destaque e preço promocional
- Busca de produtos por nome ou descrição
- Página de detalhe do produto
- Cesta de compras salva no `localStorage`
- Login, cadastro e pedido

## Como rodar

```bash
cd frontend
npm install
npm start
```

Depois abra `http://localhost:4200/`.

## Build

```bash
cd frontend
npm run build
```

Os arquivos gerados ficam em `frontend/dist/`.

## Backend

```bash
cd backend
./mvnw spring-boot:run
```

A API sobe em `http://localhost:8081/api/...` (no Windows: `mvnw.cmd spring-boot:run`).
