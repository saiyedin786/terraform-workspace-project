const { v4: uuid } = require("uuid");

let users = [
    {
        id: uuid(),
        name: "John Doe",
        email: "john@example.com"
    },
    {
        id: uuid(),
        name: "Alice",
        email: "alice@example.com"
    }
];

// GET /users
exports.getUsers = (req, res) => {
    res.status(200).json(users);
};

// GET /users/:id
exports.getUser = (req, res) => {

    const user = users.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
};

// POST /users
exports.createUser = (req, res) => {

    const { name, email } = req.body;

    const newUser = {
        id: uuid(),
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        message: "User Created",
        user: newUser
    });
};

// PUT /users/:id
exports.updateUser = (req, res) => {

    const user = users.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    res.json({
        message: "User Updated",
        user
    });
};

// DELETE /users/:id
exports.deleteUser = (req, res) => {

    const index = users.findIndex(u => u.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const deleted = users.splice(index, 1);

    res.json({
        message: "User Deleted",
        user: deleted[0]
    });
};