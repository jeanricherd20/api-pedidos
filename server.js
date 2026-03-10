const express = require("express");
const app = express();

app.use(express.json());

let orders = [];

app.post("/order", (req, res) => {
  const data = req.body;

  const order = {
    orderId: data.numeroPedido,
    value: data.valorTotal,
    creationDate: data.dataCriacao,
    items: data.items
  };

  orders.push(order);

  res.status(201).json(order);
});

app.get("/order/:id", (req, res) => {
  const order = orders.find(o => o.orderId === req.params.id);

  if (!order) {
    return res.status(404).json({ error: "Pedido não encontrado" });
  }

  res.json(order);
});

app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000");
});