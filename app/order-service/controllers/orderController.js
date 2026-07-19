const { v4: uuid } = require("uuid");

let orders = [
    {
        id: uuid(),
        userId: "user-101",
        productId: "product-101",
        quantity: 2,
        totalAmount: 130000,
        status: "PLACED",
        orderDate: new Date().toISOString()
    },
    {
        id: uuid(),
        userId: "user-102",
        productId: "product-102",
        quantity: 1,
        totalAmount: 1200,
        status: "SHIPPED",
        orderDate: new Date().toISOString()
    }
];

// GET /orders
exports.getOrders = (req, res) => {
    res.status(200).json(orders);
};

// GET /orders/:id
exports.getOrder = (req, res) => {

    const order = orders.find(o => o.id === req.params.id);

    if (!order) {
        return res.status(404).json({
            message: "Order not found"
        });
    }

    res.json(order);
};

// POST /orders
exports.createOrder = (req, res) => {

    const {
        userId,
        productId,
        quantity,
        totalAmount
    } = req.body;

    const order = {
        id: uuid(),
        userId,
        productId,
        quantity,
        totalAmount,
        status: "PLACED",
        orderDate: new Date().toISOString()
    };

    orders.push(order);

    res.status(201).json({
        message: "Order Created Successfully",
        order
    });
};

// PUT /orders/:id
exports.updateOrderStatus = (req, res) => {

    const order = orders.find(o => o.id === req.params.id);

    if (!order) {
        return res.status(404).json({
            message: "Order not found"
        });
    }

    order.status = req.body.status || order.status;

    res.json({
        message: "Order Updated Successfully",
        order
    });
};

// DELETE /orders/:id
exports.deleteOrder = (req, res) => {

    const index = orders.findIndex(o => o.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "Order not found"
        });
    }

    const deleted = orders.splice(index, 1);

    res.json({
        message: "Order Deleted Successfully",
        order: deleted[0]
    });
};