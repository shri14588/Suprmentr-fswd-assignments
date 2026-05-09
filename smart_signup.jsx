import React, { useState } from "react";

const styles = {
    container: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0a1a, #1a1a3e)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "20px"
    },
    card: {
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "20px",
        padding: "40px",
        width: "100%",
        maxWidth: "420px"
    },
    title: {
        fontSize: "1.8rem",
        color: "#fff",
        textAlign: "center",
        marginBottom: "30px"
    },
    formGroup: {
        marginBottom: "20px"
    },
    label: {
        display: "block",
        color: "#ccc",
        marginBottom: "8px",
        fontSize: "0.9rem"
    },
    input: (hasError, isValid) => ({
        width: "100%",
        padding: "12px 16px",
        borderRadius: "10px",
        border: hasError ? "1px solid #ff4757" : isValid ? "1px solid #2ed573" : "1px solid rgba(255,255,255,0.15)",
        background: "rgba(255,255,255,0.08)",
        color: "#fff",
        fontSize: "1rem",
        outline: "none",
        boxSizing: "border-box"
    }),
    error: {
        color: "#ff4757",
        fontSize: "0.8rem",
        marginTop: "5px"
    },
    strengthBar: {
        height: "6px",
        borderRadius: "3px",
        marginTop: "8px",
        transition: "all 0.3s"
    },
    strengthLabel: (color) => ({
        fontSize: "0.8rem",
        color: color,
        marginTop: "4px"
    }),
    submitBtn: {
        width: "100%",
        padding: "14px",
        borderRadius: "10px",
        border: "none",
        background: "linear-gradient(135deg, #6c63ff, #8b5cf6)",
        color: "#fff",
        fontSize: "1.1rem",
        cursor: "pointer",
        marginTop: "10px"
    },
    successMsg: {
        textAlign: "center",
        color: "#2ed573",
        fontSize: "1.2rem",
        marginTop: "20px"
    }
};

function getPasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) return { label: "Weak", color: "#ff4757", width: "20%" };
    if (score <= 2) return { label: "Fair", color: "#ffa502", width: "40%" };
    if (score <= 3) return { label: "Good", color: "#ffcc00", width: "60%" };
    if (score <= 4) return { label: "Strong", color: "#2ed573", width: "80%" };
    return { label: "Very Strong", color: "#00d2ff", width: "100%" };
}

function SmartSignupForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    function validate() {
        const newErrors = {};

        if (formData.name.trim().length < 2) {
            newErrors.name = "Name must be at least 2 characters";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (formData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        } else if (!/[A-Z]/.test(formData.password)) {
            newErrors.password = "Password must contain at least one uppercase letter";
        } else if (!/[0-9]/.test(formData.password)) {
            newErrors.password = "Password must contain at least one number";
        } else if (!/[^A-Za-z0-9]/.test(formData.password)) {
            newErrors.password = "Password must contain at least one special character";
        }

        if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        return newErrors;
    }

    function handleChange(field, value) {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => {
                const copy = { ...prev };
                delete copy[field];
                return copy;
            });
        }
    }

    function handleSubmit(e) {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setSubmitted(true);
    }

    const strength = getPasswordStrength(formData.password);

    if (submitted) {
        return (
            <div style={styles.container}>
                <div style={styles.card}>
                    <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "4rem", marginBottom: "15px" }}>✅</div>
                        <h2 style={{ color: "#2ed573", marginBottom: "10px" }}>Account Created!</h2>
                        <p style={{ color: "#888" }}>Welcome, {formData.name}!</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Create Account</h2>
                <form onSubmit={handleSubmit}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Full Name</label>
                        <input
                            style={styles.input(!!errors.name, formData.name.length >= 2)}
                            type="text"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                        />
                        {errors.name && <p style={styles.error}>{errors.name}</p>}
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                            style={styles.input(!!errors.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))}
                            type="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                        />
                        {errors.email && <p style={styles.error}>{errors.email}</p>}
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            style={styles.input(!!errors.password, formData.password.length >= 8)}
                            type="password"
                            placeholder="Create a strong password"
                            value={formData.password}
                            onChange={(e) => handleChange("password", e.target.value)}
                        />
                        {formData.password && (
                            <>
                                <div style={{
                                    ...styles.strengthBar,
                                    width: strength.width,
                                    background: strength.color
                                }} />
                                <p style={styles.strengthLabel(strength.color)}>{strength.label}</p>
                            </>
                        )}
                        {errors.password && <p style={styles.error}>{errors.password}</p>}
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Confirm Password</label>
                        <input
                            style={styles.input(
                                !!errors.confirmPassword,
                                formData.confirmPassword && formData.confirmPassword === formData.password
                            )}
                            type="password"
                            placeholder="Re-enter your password"
                            value={formData.confirmPassword}
                            onChange={(e) => handleChange("confirmPassword", e.target.value)}
                        />
                        {errors.confirmPassword && <p style={styles.error}>{errors.confirmPassword}</p>}
                    </div>

                    <button type="submit" style={styles.submitBtn}>Sign Up</button>
                </form>
            </div>
        </div>
    );
}

export default SmartSignupForm;
