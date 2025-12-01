const Order = require('../models/Order');

// Transforma os dados do request pro formato do banco
function transformOrderData(requestData) {
  return {
    orderId: requestData.numeroPedido,
    value: requestData.valorTotal,
    creationDate: new Date(requestData.dataCriacao),
    items: requestData.items.map(item => ({
      productId: parseInt(item.idItem),
      quantity: item.quantidadeItem,
      price: item.valorItem
    }))
  };
}

exports.createOrder = async (req, res) => {
  try {
    const orderData = transformOrderData(req.body);
    
    const order = new Order(orderData);
    await order.save();
    
    res.status(201).json({
      message: 'Pedido criado com sucesso',
      order: order
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        error: 'Número do pedido já existe'
      });
    }
    res.status(500).json({
      error: 'Erro ao criar pedido',
      details: error.message
    });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id });
    
    if (!order) {
      return res.status(404).json({
        error: 'Pedido não encontrado'
      });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({
      error: 'Erro ao buscar pedido',
      details: error.message
    });
  }
};

exports.listOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ creationDate: -1 });
    
    res.json({
      total: orders.length,
      orders: orders
    });
  } catch (error) {
    res.status(500).json({
      error: 'Erro ao listar pedidos',
      details: error.message
    });
  }
};

exports.updateOrder = async (req, res) => {
  try {
    const orderData = transformOrderData(req.body);
    
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.id },
      orderData,
      { new: true, runValidators: true }
    );
    
    if (!order) {
      return res.status(404).json({
        error: 'Pedido não encontrado'
      });
    }
    
    res.json({
      message: 'Pedido atualizado com sucesso',
      order: order
    });
  } catch (error) {
    res.status(500).json({
      error: 'Erro ao atualizar pedido',
      details: error.message
    });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findOneAndDelete({ orderId: req.params.id });
    
    if (!order) {
      return res.status(404).json({
        error: 'Pedido não encontrado'
      });
    }
    
    res.json({
      message: 'Pedido deletado com sucesso',
      order: order
    });
  } catch (error) {
    res.status(500).json({
      error: 'Erro ao deletar pedido',
      details: error.message
    });
  }
};
