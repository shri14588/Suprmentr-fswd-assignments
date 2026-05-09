import React, { useState } from "react";

const styles = {
    container: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0a1a, #1a1a3e)",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
    },
    title: {
        fontSize: "2.2rem",
        color: "#fff",
        marginBottom: "30px"
    },
    inputRow: {
        display: "flex",
        gap: "12px",
        marginBottom: "30px",
        width: "100%",
        maxWidth: "500px"
    },
    input: {
        flex: 1,
        padding: "14px 20px",
        borderRadius: "12px",
        border: "1px solid rgba(255,255,255,0.15)",
        background: "rgba(255,255,255,0.08)",
        color: "#fff",
        fontSize: "1rem",
        outline: "none"
    },
    addBtn: {
        padding: "14px 28px",
        borderRadius: "12px",
        border: "none",
        background: "linear-gradient(135deg, #6c63ff, #8b5cf6)",
        color: "#fff",
        fontSize: "1rem",
        cursor: "pointer"
    },
    list: {
        width: "100%",
        maxWidth: "500px",
        listStyle: "none",
        padding: 0
    },
    taskItem: (completed) => ({
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 20px",
        marginBottom: "12px",
        borderRadius: "12px",
        background: completed ? "rgba(46, 213, 115, 0.1)" : "rgba(255,255,255,0.06)",
        border: completed ? "1px solid rgba(46, 213, 115, 0.3)" : "1px solid rgba(255,255,255,0.1)",
        transition: "all 0.3s ease"
    }),
    taskText: (completed) => ({
        color: completed ? "#2ed573" : "#fff",
        fontSize: "1rem",
        textDecoration: completed ? "line-through" : "none",
        flex: 1,
        marginLeft: "12px"
    }),
    checkbox: {
        width: "22px",
        height: "22px",
        cursor: "pointer",
        accentColor: "#6c63ff"
    },
    deleteBtn: {
        padding: "8px 16px",
        borderRadius: "8px",
        border: "none",
        background: "rgba(255, 71, 87, 0.2)",
        color: "#ff4757",
        cursor: "pointer",
        fontSize: "0.9rem",
        marginLeft: "12px"
    },
    counter: {
        color: "#888",
        marginTop: "20px",
        fontSize: "0.95rem"
    },
    empty: {
        color: "#555",
        textAlign: "center",
        marginTop: "40px",
        fontSize: "1.1rem"
    }
};

function DynamicListApp() {
    const [tasks, setTasks] = useState([
        { id: 1, text: "Learn React Hooks", completed: false },
        { id: 2, text: "Build a project", completed: false },
        { id: 3, text: "Practice daily", completed: true }
    ]);
    const [inputValue, setInputValue] = useState("");

    function addTask() {
        if (inputValue.trim() === "") return;
        const newTask = {
            id: Date.now(),
            text: inputValue.trim(),
            completed: false
        };
        setTasks(prev => [...prev, newTask]);
        setInputValue("");
    }

    function deleteTask(id) {
        setTasks(prev => prev.filter(task => task.id !== id));
    }

    function toggleTask(id) {
        setTasks(prev =>
            prev.map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    }

    function handleKeyPress(e) {
        if (e.key === "Enter") addTask();
    }

    const completedCount = tasks.filter(t => t.completed).length;

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Task List</h1>

            <div style={styles.inputRow}>
                <input
                    style={styles.input}
                    type="text"
                    placeholder="Add a new task..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                <button style={styles.addBtn} onClick={addTask}>Add</button>
            </div>

            {tasks.length === 0 ? (
                <p style={styles.empty}>No tasks yet. Add one above!</p>
            ) : (
                <ul style={styles.list}>
                    {tasks.map(task => (
                        <li key={task.id} style={styles.taskItem(task.completed)}>
                            <input
                                type="checkbox"
                                style={styles.checkbox}
                                checked={task.completed}
                                onChange={() => toggleTask(task.id)}
                            />
                            <span style={styles.taskText(task.completed)}>{task.text}</span>
                            <button style={styles.deleteBtn} onClick={() => deleteTask(task.id)}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {tasks.length > 0 && (
                <p style={styles.counter}>
                    {completedCount} of {tasks.length} tasks completed
                </p>
            )}
        </div>
    );
}

export default DynamicListApp;
