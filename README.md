# API de Pedidos

API REST para gerenciar pedidos. Feita com Node.js, Express e MongoDB.

## Tecnologias

- Node.js + Express
- MongoDB + Mongoose
- dotenv

## Como rodar

1. Clone o projeto

2. Instale as dependências:
```bash
npm install
```

3. Configure o `.env` (copie do `.env.example`):
```
PORT=3000
MONGODB_URI=sua_url_do_mongodb_aqui
```

4. Inicie o servidor:
```bash
npm start
```

Servidor vai rodar em `http://localhost:3000`

## Endpoints

### POST /order - Criar pedido
```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

### GET /order/:id - Buscar por número do pedido
```
GET /order/v10089015vdb-01
```

### GET /order/list - Listar todos

### PUT /order/:id - Atualizar
Mesmo body do POST

### DELETE /order/:id - Deletar

## Como os dados são salvos

A API recebe no formato do request e transforma antes de salvar:

- `numeroPedido` → `orderId`
- `valorTotal` → `value`
- `dataCriacao` → `creationDate`
- `items.idItem` → `items.productId` (convertido pra número)
- `items.quantidadeItem` → `items.quantity`
- `items.valorItem` → `items.price`

## Estrutura

```
controllers/    # lógica dos endpoints
models/         # schema do MongoDB
routes/         # rotas da API
server.js       # arquivo principal
```

## Testando

Tem um arquivo `postman_collection.json` na raiz do projeto que você pode importar no Postman ou Insomnia pra facilitar os testes.

Ou use curl:
```bash
curl -X POST http://localhost:3000/order \
-H "Content-Type: application/json" \
-d '{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [{"idItem": "2434", "quantidadeItem": 1, "valorItem": 1000}]
}'
```

## Observações

- A API faz validação básica e retorna erros quando necessário
- Não permite pedidos duplicados (mesmo numeroPedido)
- Retorna 404 quando o pedido não existe
