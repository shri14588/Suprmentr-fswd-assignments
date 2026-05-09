import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";

const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 40px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(255,255,255,0.08)"
};

const logoStyle = {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#8b5cf6",
    textDecoration: "none"
};

const linkContainerStyle = {
    display: "flex",
    gap: "25px",
    listStyle: "none"
};

const linkStyle = (isActive) => ({
    color: isActive ? "#8b5cf6" : "#aaa",
    textDecoration: "none",
    fontSize: "1rem",
    fontWeight: isActive ? "bold" : "normal",
    borderBottom: isActive ? "2px solid #8b5cf6" : "2px solid transparent",
    paddingBottom: "4px",
    transition: "all 0.3s"
});

const pageStyle = {
    minHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    textAlign: "center"
};

function Navbar() {
    const location = useLocation();

    const links = [
        { path: "/", label: "Home" },
        { path: "/about", label: "About" },
        { path: "/services", label: "Services" },
        { path: "/contact", label: "Contact" }
    ];

    return (
        <nav style={navStyle}>
            <Link to="/" style={logoStyle}>MultiPage</Link>
            <div style={linkContainerStyle}>
                {links.map(link => (
                    <Link
                        key={link.path}
                        to={link.path}
                        style={linkStyle(location.pathname === link.path)}
                    >
                        {link.label}
                    </Link>
                ))}
            </div>
        </nav>
    );
}

function Home() {
    return (
        <div style={pageStyle}>
            <h1 style={{ fontSize: "3rem", color: "#fff", marginBottom: "15px" }}>
                Welcome Home
            </h1>
            <p style={{ color: "#888", fontSize: "1.2rem", maxWidth: "500px" }}>
                This is a multi-page single page application built with React Router. 
                Navigate using the links above to explore different pages.
            </p>
            <div style={{ marginTop: "30px", fontSize: "5rem" }}>🏠</div>
        </div>
    );
}

function About() {
    return (
        <div style={pageStyle}>
            <h1 style={{ fontSize: "3rem", color: "#fff", marginBottom: "15px" }}>
                About Us
            </h1>
            <p style={{ color: "#888", fontSize: "1.2rem", maxWidth: "500px" }}>
                We are a team of passionate developers building modern web applications 
                using cutting-edge technologies like React, Node.js, and more.
            </p>
            <div style={{ marginTop: "30px", fontSize: "5rem" }}>👥</div>
        </div>
    );
}

function Services() {
    const services = [
        { icon: "💻", title: "Web Development", desc: "Full-stack web applications" },
        { icon: "📱", title: "Mobile Apps", desc: "Cross-platform mobile solutions" },
        { icon: "☁️", title: "Cloud Services", desc: "Scalable cloud infrastructure" }
    ];

    return (
        <div style={pageStyle}>
            <h1 style={{ fontSize: "3rem", color: "#fff", marginBottom: "30px" }}>
                Our Services
            </h1>
            <div style={{ display: "flex", gap: "25px", flexWrap: "wrap", justifyContent: "center" }}>
                {services.map(service => (
                    <div key={service.title} style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "16px",
                        padding: "30px",
                        width: "220px",
                        textAlign: "center"
                    }}>
                        <div style={{ fontSize: "3rem", marginBottom: "15px" }}>{service.icon}</div>
                        <h3 style={{ color: "#fff", marginBottom: "8px" }}>{service.title}</h3>
                        <p style={{ color: "#888", fontSize: "0.9rem" }}>{service.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Contact() {
    return (
        <div style={pageStyle}>
            <h1 style={{ fontSize: "3rem", color: "#fff", marginBottom: "15px" }}>
                Contact Us
            </h1>
            <p style={{ color: "#888", fontSize: "1.2rem", maxWidth: "500px", marginBottom: "25px" }}>
                Get in touch with us. We would love to hear from you.
            </p>
            <div style={{
                background: "rgba(255,255,255,0.06)",
                borderRadius: "16px",
                padding: "30px",
                textAlign: "left"
            }}>
                <p style={{ color: "#aaa", marginBottom: "10px" }}>📧 contact@multipage.com</p>
                <p style={{ color: "#aaa", marginBottom: "10px" }}>📞 +1 (555) 123-4567</p>
                <p style={{ color: "#aaa" }}>📍 123 React Street, JS City</p>
            </div>
        </div>
    );
}

function MultiPageApp() {
    return (
        <Router>
            <div style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
            }}>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </div>
        </Router>
    );
}

export default MultiPageApp;
