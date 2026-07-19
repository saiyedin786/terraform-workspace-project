const { v4: uuid } = require("uuid");

let products = [
    {
        id: uuid(),
        name: "Laptop",
        description: "Dell Inspiron 15",
        category: "Electronics",
        price: 65000,
        quantity: 10
    },
    {
        id: uuid(),
        name: "Mouse",
        description: "Wireless Mouse",
        category: "Accessories",
        price: 1200,
        quantity: 50
    }
];

// GET /products
exports.getProducts = (req, res) => {
    res.status(200).json(products);
};

// GET /products/:id
exports.getProduct = (req, res) => {

    const product = products.find(p => p.id === req.params.id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
};

// POST /products
exports.createProduct = (req, res) => {

    const {
        name,
        description,
        category,
        price,
        quantity
    } = req.body;

    const product = {
        id: uuid(),
        name,
        description,
        category,
        price,
        quantity
    };

    products.push(product);

    res.status(201).json({
        message: "Product Created",
        product
    });
};

// PUT /products/:id
exports.updateProduct = (req, res) => {

    const product = products.find(p => p.id === req.params.id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    product.name = req.body.name || product.name;
    product.description = req.body.description || product.description;
    product.category = req.body.category || product.category;
    product.price = req.body.price ?? product.price;
    product.quantity = req.body.quantity ?? product.quantity;

    res.json({
        message: "Product Updated",
        product
    });
};

// DELETE /products/:id
exports.deleteProduct = (req, res) => {

    const index = products.findIndex(p => p.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(index, 1);

    res.json({
        message: "Product Deleted",
        product: deletedProduct[0]
    });
};