const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = 3000;
const MONGO_URI = "mongodb://localhost:27017/role_guard";
const JWT_SECRET = "role_guard_secret_key_change_in_production";

app.use(express.json());

mongoose.connect(MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("MongoDB connection error:", err));

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" }
}, { timestamps: true });

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);

const resourceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    isPublic: { type: Boolean, default: true }
}, { timestamps: true });

const Resource = mongoose.model("Resource", resourceSchema);

function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Authentication required" });
    }
    try {
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ error: "Invalid or expired token" });
    }
}

function authorize(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                error: "Access denied",
                message: `This action requires one of these roles: ${roles.join(", ")}`,
                yourRole: req.user.role
            });
        }
        next();
    };
}

app.post("/api/auth/register", async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ error: "Name, email, and password are required" });
        }
        const exists = await User.findOne({ email });
        if (exists) return res.status(409).json({ error: "Email already registered" });

        const user = new User({ name, email, password, role: role || "user" });
        await user.save();

        const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "24h" });
        res.status(201).json({ message: "Registered successfully", token, user: { id: user._id, name: user.name, role: user.role } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ error: "Invalid credentials" });

        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

        const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "24h" });
        res.json({ message: "Login successful", token, user: { id: user._id, name: user.name, role: user.role } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/api/resources", authenticate, async (req, res) => {
    try {
        const filter = req.user.role === "admin" ? {} : { $or: [{ isPublic: true }, { createdBy: req.user.id }] };
        const resources = await Resource.find(filter).populate("createdBy", "name email role");
        res.json({ count: resources.length, resources });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/api/resources", authenticate, async (req, res) => {
    try {
        const resource = new Resource({ ...req.body, createdBy: req.user.id });
        await resource.save();
        res.status(201).json(resource);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put("/api/resources/:id", authenticate, async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);
        if (!resource) return res.status(404).json({ error: "Resource not found" });

        if (req.user.role !== "admin" && resource.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ error: "You can only edit your own resources" });
        }

        Object.assign(resource, req.body);
        await resource.save();
        res.json(resource);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete("/api/resources/:id", authenticate, authorize("admin"), async (req, res) => {
    try {
        const resource = await Resource.findByIdAndDelete(req.params.id);
        if (!resource) return res.status(404).json({ error: "Resource not found" });
        res.json({ message: "Resource deleted", resource });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/api/admin/users", authenticate, authorize("admin"), async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json({ count: users.length, users });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.patch("/api/admin/users/:id/role", authenticate, authorize("admin"), async (req, res) => {
    try {
        const { role } = req.body;
        if (!["user", "admin"].includes(role)) {
            return res.status(400).json({ error: "Role must be 'user' or 'admin'" });
        }
        const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select("-password");
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json({ message: "Role updated", user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/api/admin/users/:id", authenticate, authorize("admin"), async (req, res) => {
    try {
        if (req.params.id === req.user.id) {
            return res.status(400).json({ error: "Cannot delete your own account" });
        }
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ error: "User not found" });
        await Resource.deleteMany({ createdBy: user._id });
        res.json({ message: "User and their resources deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Role Guard API running at http://localhost:${PORT}`);
    console.log("Public Routes:");
    console.log("  POST /api/auth/register");
    console.log("  POST /api/auth/login");
    console.log("Authenticated Routes:");
    console.log("  GET/POST       /api/resources");
    console.log("  PUT            /api/resources/:id");
    console.log("Admin Only Routes:");
    console.log("  DELETE         /api/resources/:id");
    console.log("  GET            /api/admin/users");
    console.log("  PATCH          /api/admin/users/:id/role");
    console.log("  DELETE         /api/admin/users/:id");
});
