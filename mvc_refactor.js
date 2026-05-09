const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const Task = {
    tasks: [
        { id: 1, title: "Learn MVC Pattern", description: "Understand Model-View-Controller architecture", status: "completed", priority: "high", createdAt: new Date().toISOString() },
        { id: 2, title: "Refactor Task API", description: "Reorganize code into MVC structure", status: "in-progress", priority: "high", createdAt: new Date().toISOString() },
        { id: 3, title: "Add validation", description: "Implement input validation middleware", status: "pending", priority: "medium", createdAt: new Date().toISOString() }
    ],
    nextId: 4,

    findAll(filters) {
        let result = [...this.tasks];
        if (filters.status) result = result.filter(t => t.status === filters.status);
        if (filters.priority) result = result.filter(t => t.priority === filters.priority);
        return result;
    },

    findById(id) {
        return this.tasks.find(t => t.id === id);
    },

    create(data) {
        const task = {
            id: this.nextId++,
            title: data.title,
            description: data.description || "",
            status: "pending",
            priority: data.priority || "medium",
            createdAt: new Date().toISOString()
        };
        this.tasks.push(task);
        return task;
    },

    update(id, data) {
        const task = this.findById(id);
        if (!task) return null;
        if (data.title) task.title = data.title;
        if (data.description !== undefined) task.description = data.description;
        if (data.status) task.status = data.status;
        if (data.priority) task.priority = data.priority;
        return task;
    },

    delete(id) {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index === -1) return null;
        return this.tasks.splice(index, 1)[0];
    },

    getStats() {
        const total = this.tasks.length;
        return {
            total,
            completed: this.tasks.filter(t => t.status === "completed").length,
            inProgress: this.tasks.filter(t => t.status === "in-progress").length,
            pending: this.tasks.filter(t => t.status === "pending").length
        };
    }
};

const taskController = {
    getAllTasks(req, res) {
        const filters = { status: req.query.status, priority: req.query.priority };
        const tasks = Task.findAll(filters);
        res.json({ count: tasks.length, tasks });
    },

    getTaskById(req, res) {
        const task = Task.findById(parseInt(req.params.id));
        if (!task) return res.status(404).json({ error: "Task not found" });
        res.json(task);
    },

    createTask(req, res) {
        const { title } = req.body;
        if (!title) return res.status(400).json({ error: "Title is required" });
        const task = Task.create(req.body);
        res.status(201).json(task);
    },

    updateTask(req, res) {
        const task = Task.update(parseInt(req.params.id), req.body);
        if (!task) return res.status(404).json({ error: "Task not found" });
        res.json(task);
    },

    deleteTask(req, res) {
        const task = Task.delete(parseInt(req.params.id));
        if (!task) return res.status(404).json({ error: "Task not found" });
        res.json({ message: "Task deleted", task });
    },

    getStats(req, res) {
        res.json(Task.getStats());
    }
};

const taskRoutes = express.Router();

taskRoutes.get("/", taskController.getAllTasks);
taskRoutes.get("/stats", taskController.getStats);
taskRoutes.get("/:id", taskController.getTaskById);
taskRoutes.post("/", taskController.createTask);
taskRoutes.put("/:id", taskController.updateTask);
taskRoutes.delete("/:id", taskController.deleteTask);

app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Task API - MVC Architecture",
        structure: {
            model: "Task object with data and data-access methods",
            view: "JSON responses (API)",
            controller: "taskController handles request/response logic",
            routes: "taskRoutes defines URL-to-controller mapping"
        },
        endpoints: [
            "GET    /api/tasks",
            "GET    /api/tasks/stats",
            "GET    /api/tasks/:id",
            "POST   /api/tasks",
            "PUT    /api/tasks/:id",
            "DELETE /api/tasks/:id"
        ]
    });
});

app.listen(PORT, () => {
    console.log(`MVC Task API running at http://localhost:${PORT}`);
});
