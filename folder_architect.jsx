import React, { useState, useEffect } from "react";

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
        marginBottom: "10px"
    },
    subtitle: {
        color: "#888",
        marginBottom: "30px"
    },
    loading: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "60px",
        gap: "15px"
    },
    spinner: {
        width: "50px",
        height: "50px",
        border: "4px solid rgba(255,255,255,0.1)",
        borderTopColor: "#6c63ff",
        borderRadius: "50%",
        animation: "spin 1s linear infinite"
    },
    errorBox: {
        background: "rgba(255,71,87,0.15)",
        border: "1px solid #ff4757",
        borderRadius: "12px",
        padding: "20px 30px",
        maxWidth: "500px",
        textAlign: "center",
        color: "#ff6b81"
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "20px",
        width: "100%",
        maxWidth: "900px"
    },
    card: {
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "16px",
        padding: "25px",
        transition: "transform 0.3s"
    },
    userName: {
        color: "#fff",
        fontSize: "1.1rem",
        fontWeight: "bold",
        marginBottom: "6px"
    },
    userEmail: {
        color: "#6c63ff",
        fontSize: "0.9rem",
        marginBottom: "10px"
    },
    userDetail: {
        color: "#888",
        fontSize: "0.85rem",
        marginBottom: "4px"
    },
    retryBtn: {
        marginTop: "15px",
        padding: "10px 24px",
        borderRadius: "10px",
        border: "none",
        background: "linear-gradient(135deg, #ff4757, #ff6b81)",
        color: "#fff",
        cursor: "pointer",
        fontSize: "0.95rem"
    }
};

function FolderArchitect() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    function fetchUsers() {
        setLoading(true);
        setError(null);

        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => {
                if (!response.ok) throw new Error("Failed to fetch data");
                return response.json();
            })
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchUsers();
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div style={styles.container}>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <h1 style={styles.title}>Folder Architect</h1>
            <p style={styles.subtitle}>Retrieving user data from JSONPlaceholder API</p>

            {loading && (
                <div style={styles.loading}>
                    <div style={styles.spinner}></div>
                    <p style={{ color: "#aaa" }}>Loading data...</p>
                </div>
            )}

            {error && (
                <div style={styles.errorBox}>
                    <p>{error}</p>
                    <button style={styles.retryBtn} onClick={fetchUsers}>Retry</button>
                </div>
            )}

            {!loading && !error && (
                <div style={styles.grid}>
                    {users.map(user => (
                        <div key={user.id} style={styles.card}>
                            <div style={styles.userName}>{user.name}</div>
                            <div style={styles.userEmail}>{user.email}</div>
                            <div style={styles.userDetail}> {user.phone}</div>
                            <div style={styles.userDetail}> {user.website}</div>
                            <div style={styles.userDetail}>{user.company.name}</div>
                            <div style={styles.userDetail}> {user.address.city}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default FolderArchitect;
