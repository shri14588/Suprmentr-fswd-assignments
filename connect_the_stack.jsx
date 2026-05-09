import React, { useState, useEffect } from "react";

const API_BASE = "http://localhost:3000/api";

const styles = {
    app: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0a1a, #1a1a3e)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#fff"
    },
    navbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 40px",
        background: "rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.08)"
    },
    logo: {
        fontSize: "1.5rem",
        fontWeight: "bold",
        color: "#6c63ff"
    },
    navBtns: {
        display: "flex",
        gap: "12px"
    },
    navBtn: (active) => ({
        padding: "8px 20px",
        borderRadius: "8px",
        border: active ? "1px solid #6c63ff" : "1px solid rgba(255,255,255,0.15)",
        background: active ? "rgba(108,99,255,0.2)" : "transparent",
        color: active ? "#6c63ff" : "#aaa",
        cursor: "pointer",
        fontSize: "0.9rem"
    }),
    container: {
        maxWidth: "800px",
        margin: "0 auto",
        padding: "30px 20px"
    },
    card: {
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "14px",
        padding: "25px",
        marginBottom: "15px"
    },
    inputRow: {
        display: "flex",
        gap: "12px",
        marginBottom: "20px"
    },
    input: {
        flex: 1,
        padding: "12px 16px",
        borderRadius: "10px",
        border: "1px solid rgba(255,255,255,0.15)",
        background: "rgba(255,255,255,0.08)",
        color: "#fff",
        fontSize: "1rem",
        outline: "none"
    },
    btn: (color) => ({
        padding: "12px 24px",
        borderRadius: "10px",
        border: "none",
        background: color || "linear-gradient(135deg, #6c63ff, #8b5cf6)",
        color: "#fff",
        cursor: "pointer",
        fontSize: "0.95rem"
    }),
    deleteBtn: {
        padding: "6px 14px",
        borderRadius: "8px",
        border: "none",
        background: "rgba(255,71,87,0.2)",
        color: "#ff4757",
        cursor: "pointer",
        fontSize: "0.85rem"
    },
    taskTitle: (done) => ({
        fontSize: "1.1rem",
        color: done ? "#2ed573" : "#fff",
        textDecoration: done ? "line-through" : "none",
        flex: 1
    }),
    taskRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px"
    },
    badge: (status) => ({
        padding: "4px 10px",
        borderRadius: "6px",
        fontSize: "0.75rem",
        background: status === "completed" ? "rgba(46,213,115,0.2)" : status === "in-progress" ? "rgba(255,165,2,0.2)" : "rgba(108,99,255,0.2)",
        color: status === "completed" ? "#2ed573" : status === "in-progress" ? "#ffa502" : "#6c63ff"
    }),
    loading: {
        textAlign: "center",
        padding: "40px",
        color: "#888"
    },
    error: {
        textAlign: "center",
        padding: "20px",
        color: "#ff4757",
        background: "rgba(255,71,87,0.1)",
        borderRadius: "10px",
        marginBottom: "20px"
    },
    authCard: {
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "20px",
        padding: "40px",
        maxWidth: "400px",
        margin: "60px auto"
    },
    formGroup: {
        marginBottom: "18px"
    },
    label: {
        display: "block",
        color: "#ccc",
        marginBottom: "6px",
        fontSize: "0.9rem"
    }
};

function LoginForm({ onLogin }) {
    const [email, setEmail] = useState("admin@test.com");
    const [password, setPassword] = useState("password123");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const res = await fetch(`${API_BASE}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Login failed");
            onLogin(data.token, data.user);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={styles.authCard}>
            <h2 style={{ textAlign: "center", marginBottom: "25px" }}>Login</h2>
            {error && <div style={styles.error}>{error}</div>}
            <form onSubmit={handleSubmit}>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Email</label>
                    <input style={styles.input} type="email" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Password</label>
                    <input style={styles.input} type="password" value={password} onChange={e => setPassword(e.target.value)} />
                </div>
                <button type="submit" style={{ ...styles.btn(), width: "100%", opacity: loading ? 0.6 : 1 }} disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}

function TaskList({ token }) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [newTitle, setNewTitle] = useState("");
    const [newDesc, setNewDesc] = useState("");

    const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };

    async function fetchTasks() {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/tasks`, { headers });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setTasks(data.tasks || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchTasks();
    }, []);

    async function addTask() {
        if (!newTitle.trim()) return;
        try {
            const res = await fetch(`${API_BASE}/tasks`, {
                method: "POST",
                headers,
                body: JSON.stringify({ title: newTitle, description: newDesc })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setTasks(prev => [...prev, data]);
            setNewTitle("");
            setNewDesc("");
        } catch (err) {
            setError(err.message);
        }
    }

    async function toggleStatus(task) {
        const nextStatus = task.status === "completed" ? "pending" : "completed";
        try {
            const res = await fetch(`${API_BASE}/tasks/${task.id || task._id}`, {
                method: "PUT",
                headers,
                body: JSON.stringify({ status: nextStatus })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setTasks(prev => prev.map(t => (t.id || t._id) === (task.id || task._id) ? data : t));
        } catch (err) {
            setError(err.message);
        }
    }

    async function deleteTask(taskId) {
        try {
            const res = await fetch(`${API_BASE}/tasks/${taskId}`, { method: "DELETE", headers });
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error);
            }
            setTasks(prev => prev.filter(t => (t.id || t._id) !== taskId));
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) return <div style={styles.loading}>Loading tasks...</div>;

    return (
        <div style={styles.container}>
            <h2 style={{ marginBottom: "20px" }}>My Tasks</h2>

            {error && <div style={styles.error}>{error}</div>}

            <div style={styles.card}>
                <div style={styles.inputRow}>
                    <input
                        style={styles.input}
                        placeholder="Task title"
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                        onKeyPress={e => e.key === "Enter" && addTask()}
                    />
                </div>
                <div style={styles.inputRow}>
                    <input
                        style={styles.input}
                        placeholder="Description (optional)"
                        value={newDesc}
                        onChange={e => setNewDesc(e.target.value)}
                    />
                    <button style={styles.btn()} onClick={addTask}>Add Task</button>
                </div>
            </div>

            {tasks.length === 0 && <div style={styles.loading}>No tasks yet. Add one above!</div>}

            {tasks.map(task => (
                <div key={task.id || task._id} style={styles.card}>
                    <div style={styles.taskRow}>
                        <input
                            type="checkbox"
                            checked={task.status === "completed"}
                            onChange={() => toggleStatus(task)}
                            style={{ width: "20px", height: "20px", cursor: "pointer", accentColor: "#6c63ff" }}
                        />
                        <div style={{ flex: 1, marginLeft: "10px" }}>
                            <div style={styles.taskTitle(task.status === "completed")}>{task.title}</div>
                            {task.description && <div style={{ color: "#666", fontSize: "0.85rem", marginTop: "4px" }}>{task.description}</div>}
                        </div>
                        <span style={styles.badge(task.status)}>{task.status}</span>
                        <button style={styles.deleteBtn} onClick={() => deleteTask(task.id || task._id)}>Delete</button>
                    </div>
                </div>
            ))}
        </div>
    );
}

function ConnectTheStack() {
    const [token, setToken] = useState(localStorage.getItem("token") || "");
    const [user, setUser] = useState(null);
    const [page, setPage] = useState("tasks");

    function handleLogin(newToken, userData) {
        setToken(newToken);
        setUser(userData);
        localStorage.setItem("token", newToken);
    }

    function handleLogout() {
        setToken("");
        setUser(null);
        localStorage.removeItem("token");
    }

    if (!token) {
        return (
            <div style={styles.app}>
                <nav style={styles.navbar}>
                    <div style={styles.logo}>FullStack App</div>
                </nav>
                <LoginForm onLogin={handleLogin} />
            </div>
        );
    }

    return (
        <div style={styles.app}>
            <nav style={styles.navbar}>
                <div style={styles.logo}>FullStack App</div>
                <div style={styles.navBtns}>
                    <button style={styles.navBtn(page === "tasks")} onClick={() => setPage("tasks")}>Tasks</button>
                    <span style={{ color: "#888", alignSelf: "center" }}>{user?.name || "User"}</span>
                    <button style={{ ...styles.deleteBtn, padding: "8px 16px" }} onClick={handleLogout}>Logout</button>
                </div>
            </nav>
            {page === "tasks" && <TaskList token={token} />}
        </div>
    );
}

export default ConnectTheStack;
