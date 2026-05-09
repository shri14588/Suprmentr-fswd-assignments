const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let tasks = [
    { id: 1, title: "Learn Express.js", description: "Study Express routing and middleware", status: "completed", priority: "high", createdAt: new Date().toISOString() },
    { id: 2, title: "Build REST API", description: "Create CRUD endpoints for task manager", status: "in-progress", priority: "high", createdAt: new Date().toISOString() },
    { id: 3, title: "Test with Postman", description: "Verify all API endpoints using Postman", status: "pending", priority: "medium", createdAt: new Date().toISOString() },
    { id: 4, title: "Write documentation", description: "Document API endpoints and usage", status: "pending", priority: "low", createdAt: new Date().toISOString() }
];

let nextId = 5;

app.get("/api/tasks", (req, res) => {
    const { status, priority, sort } = req.query;
    let result = [...tasks];

    if (status) result = result.filter(t => t.status === status);
    if (priority) result = result.filter(t => t.priority === priority);
    if (sort === "newest") result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (sort === "oldest") result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

    res.json({ count: result.length, tasks: result });
});

app.get("/api/tasks/stats", (req, res) => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "completed").length;
    const inProgress = tasks.filter(t => t.status === "in-progress").length;
    const pending = tasks.filter(t => t.status === "pending").length;
    res.json({ total, completed, inProgress, pending, completionRate: total > 0 ? ((completed / total) * 100).toFixed(1) + "%" : "0%" });
});

app.get("/api/tasks/:id", (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
});

app.post("/api/tasks", (req, res) => {
    const { title, description, priority } = req.body;
    if (!title) return res.status(400).json({ error: "Title is required" });

    const validPriorities = ["low", "medium", "high"];
    const taskPriority = validPriorities.includes(priority) ? priority : "medium";

    const newTask = {
        id: nextId++,
        title,
        description: description || "",
        status: "pending",
        priority: taskPriority,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.put("/api/tasks/:id", (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: "Task not found" });

    const { title, description, status, priority } = req.body;
    const validStatuses = ["pending", "in-progress", "completed"];
    const validPriorities = ["low", "medium", "high"];

    if (title) task.title = title;
    if (description !== undefined) task.description = description;
    if (status && validStatuses.includes(status)) task.status = status;
    if (priority && validPriorities.includes(priority)) task.priority = priority;

    res.json(task);
});

app.patch("/api/tasks/:id/status", (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: "Task not found" });

    const { status } = req.body;
    const validStatuses = ["pending", "in-progress", "completed"];
    if (!validStatuses.includes(status)) return res.status(400).json({ error: "Invalid status. Use: pending, in-progress, completed" });

    task.status = status;
    res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
    const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Task not found" });
    const deleted = tasks.splice(index, 1);
    res.json({ message: "Task deleted successfully", task: deleted[0] });
});

app.delete("/api/tasks", (req, res) => {
    const { status } = req.query;
    if (!status) return res.status(400).json({ error: "Provide a status query to bulk delete" });
    const before = tasks.length;
    tasks = tasks.filter(t => t.status !== status);
    const deleted = before - tasks.length;
    res.json({ message: `${deleted} tasks with status '${status}' deleted` });
});

app.listen(PORT, () => {
    console.log(`Task API running at http://localhost:${PORT}`);
    console.log("Endpoints:");
    console.log("  GET    /api/tasks          - List tasks (query: status, priority, sort)");
    console.log("  GET    /api/tasks/stats     - Task statistics");
    console.log("  GET    /api/tasks/:id       - Get single task");
    console.log("  POST   /api/tasks           - Create task");
    console.log("  PUT    /api/tasks/:id       - Update task");
    console.log("  PATCH  /api/tasks/:id/status - Update status only");
    console.log("  DELETE /api/tasks/:id       - Delete task");
    console.log("  DELETE /api/tasks?status=   - Bulk delete by status");
});
