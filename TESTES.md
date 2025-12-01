# Testes

Exemplos de requisições pra testar a API.

Servidor precisa estar rodando: `npm run dev`

## 1. Criar Pedido

**POST** `http://localhost:3000/order`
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

Resposta (sucesso):
```json
{
  "message": "Pedido criado com sucesso",
  "order": { ... }
}
```

## 2. Buscar por ID

**GET** `http://localhost:3000/order/v10089015vdb-01`

## 3. Listar Todos

**GET** `http://localhost:3000/order/list`

## 4. Atualizar

**PUT** `http://localhost:3000/order/v10089015vdb-01`

Body: igual ao POST

## 5. Deletar

**DELETE** `http://localhost:3000/order/v10089015vdb-01`

---

## Erros comuns

- Pedido duplicado → retorna 400
- Pedido não encontrado → retorna 404
- Erro no servidor → retorna 500

## Como testar

Use Postman, Insomnia ou Thunder Client (extensão do VS Code). 

Tem um arquivo `postman_collection.json` que você pode importar com todas as requisições prontas.
