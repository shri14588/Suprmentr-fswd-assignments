const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;
const MONGO_URI = "mongodb://localhost:27017/crud_lab";

app.use(express.json());

mongoose.connect(MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("MongoDB connection error:", err));

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    description: { type: String, default: "" },
    inStock: { type: Boolean, default: true },
    quantity: { type: Number, default: 0, min: 0 }
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);

app.post("/api/products", async (req, res) => {
    try {
        const product = new Product(req.body);
        const saved = await product.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.post("/api/products/bulk", async (req, res) => {
    try {
        const products = await Product.insertMany(req.body.products);
        res.status(201).json({ count: products.length, products });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.get("/api/products", async (req, res) => {
    try {
        const { category, inStock, minPrice, maxPrice, sort, page, limit } = req.query;
        const filter = {};

        if (category) filter.category = category;
        if (inStock !== undefined) filter.inStock = inStock === "true";
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = parseFloat(minPrice);
            if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
        }

        const pageNum = parseInt(page) || 1;
        const limitNum = parseInt(limit) || 10;
        const skip = (pageNum - 1) * limitNum;

        let sortObj = {};
        if (sort === "price_asc") sortObj = { price: 1 };
        else if (sort === "price_desc") sortObj = { price: -1 };
        else if (sort === "newest") sortObj = { createdAt: -1 };
        else sortObj = { createdAt: -1 };

        const total = await Product.countDocuments(filter);
        const products = await Product.find(filter).sort(sortObj).skip(skip).limit(limitNum);

        res.json({
            total,
            page: pageNum,
            totalPages: Math.ceil(total / limitNum),
            count: products.length,
            products
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.patch("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json({ message: "Product deleted", product });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/api/products", async (req, res) => {
    try {
        const { category } = req.query;
        if (!category) return res.status(400).json({ error: "Provide category query param" });
        const result = await Product.deleteMany({ category });
        res.json({ message: `Deleted ${result.deletedCount} products from category '${category}'` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/api/products-stats", async (req, res) => {
    try {
        const stats = await Product.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 },
                    avgPrice: { $avg: "$price" },
                    minPrice: { $min: "$price" },
                    maxPrice: { $max: "$price" },
                    totalValue: { $sum: { $multiply: ["$price", "$quantity"] } }
                }
            },
            { $sort: { count: -1 } }
        ]);
        res.json(stats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`CRUD Lab API running at http://localhost:${PORT}`);
    console.log("Endpoints:");
    console.log("  POST   /api/products       - Create product");
    console.log("  POST   /api/products/bulk   - Bulk create");
    console.log("  GET    /api/products        - List (filter, sort, paginate)");
    console.log("  GET    /api/products/:id    - Get one");
    console.log("  PUT    /api/products/:id    - Full update");
    console.log("  PATCH  /api/products/:id    - Partial update");
    console.log("  DELETE /api/products/:id    - Delete one");
    console.log("  DELETE /api/products?category= - Bulk delete");
    console.log("  GET    /api/products-stats  - Aggregation stats");
});
