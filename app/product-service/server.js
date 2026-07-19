const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        service: "Product Service",
        status: "Running"
    });
});

app.use("/products", productRoutes);

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
    console.log(`Product Service running on port ${PORT}`);
});