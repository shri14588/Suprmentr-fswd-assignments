import React, { useState } from "react";

const moods = [
    { emoji: "😄", label: "Happy", color: "#2ed573", bg: "rgba(46, 213, 115, 0.15)" },
    { emoji: "😢", label: "Sad", color: "#3742fa", bg: "rgba(55, 66, 250, 0.15)" },
    { emoji: "😡", label: "Angry", color: "#ff4757", bg: "rgba(255, 71, 87, 0.15)" },
    { emoji: "😰", label: "Anxious", color: "#ffa502", bg: "rgba(255, 165, 2, 0.15)" },

];

const styles = {
    container: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    title: {
        fontSize: "2.5rem",
        color: "#fff",
        marginBottom: "10px"
    },
    subtitle: {
        color: "#888",
        marginBottom: "40px",
        fontSize: "1.1rem"
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        maxWidth: "600px",
        width: "100%",
        marginBottom: "40px"
    },
    moodBtn: (isSelected, mood) => ({
        padding: "25px 15px",
        borderRadius: "16px",
        border: isSelected ? `2px solid ${mood.color}` : "2px solid rgba(255,255,255,0.1)",
        background: isSelected ? mood.bg : "rgba(255,255,255,0.05)",
        cursor: "pointer",
        textAlign: "center",
        transition: "all 0.3s ease",
        transform: isSelected ? "scale(1.08)" : "scale(1)"
    }),
    emoji: {
        fontSize: "2.5rem",
        display: "block",
        marginBottom: "8px"
    },
    label: (isSelected, mood) => ({
        color: isSelected ? mood.color : "#aaa",
        fontSize: "0.9rem",
        fontWeight: isSelected ? "bold" : "normal"
    }),
    resultCard: (mood) => ({
        background: mood ? mood.bg : "transparent",
        border: mood ? `1px solid ${mood.color}` : "none",
        borderRadius: "20px",
        padding: "30px 50px",
        textAlign: "center",
        maxWidth: "400px"
    }),
    resultEmoji: {
        fontSize: "4rem",
        marginBottom: "10px"
    },
    resultText: (mood) => ({
        fontSize: "1.3rem",
        color: mood ? mood.color : "#fff",
        fontWeight: "bold"
    }),
    history: {
        marginTop: "30px",
        color: "#888",
        textAlign: "center"
    },
    historyItem: {
        display: "inline-block",
        fontSize: "1.5rem",
        margin: "0 5px"
    }
};

function MoodTracker() {
    const [selectedMood, setSelectedMood] = useState(null);
    const [moodHistory, setMoodHistory] = useState([]);

    function handleMoodSelect(mood) {
        setSelectedMood(mood);
        setMoodHistory(prev => [...prev, mood.emoji]);
    }

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Mood Tracker</h1>
            <p style={styles.subtitle}>How are you feeling right now?</p>

            <div style={styles.grid}>
                {moods.map((mood) => (
                    <div
                        key={mood.label}
                        style={styles.moodBtn(selectedMood?.label === mood.label, mood)}
                        onClick={() => handleMoodSelect(mood)}
                    >
                        <span style={styles.emoji}>{mood.emoji}</span>
                        <span style={styles.label(selectedMood?.label === mood.label, mood)}>
                            {mood.label}
                        </span>
                    </div>
                ))}
            </div>

            {selectedMood && (
                <div style={styles.resultCard(selectedMood)}>
                    <div style={styles.resultEmoji}>{selectedMood.emoji}</div>
                    <div style={styles.resultText(selectedMood)}>
                        You are feeling {selectedMood.label}
                    </div>
                </div>
            )}

            {moodHistory.length > 0 && (
                <div style={styles.history}>
                    <p>Mood History:</p>
                    <div>
                        {moodHistory.map((emoji, i) => (
                            <span key={i} style={styles.historyItem}>{emoji}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default MoodTracker;
