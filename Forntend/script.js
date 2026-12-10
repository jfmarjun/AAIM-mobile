
/* =====================================
   AAIM - ARJUN'S AI MODEL
   SKY BLUE & BLACK THEME
===================================== */

@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700&display=swap');


/* GLOBAL SETTINGS */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Orbitron', sans-serif;
}

:root {
    --bg: #050B14;
    --panel: #0B1928;
    --blue: #38BDF8;
    --blue-light: #7DD3FC;
    --blue-glow: rgba(56, 189, 248, 0.45);
    --text: #E2E8F0;
    --muted: #94A3B8;
    --green: #4ADE80;
    --red: #F87171;
    --border: rgba(56, 189, 248, 0.35);
}


/* BODY */

body {
    background: var(--bg);
    color: var(--blue);
    padding: 20px;
    min-height: 100vh;
    overflow-x: hidden;
}


/* HEADER */

header {
    text-align: center;
    margin-top: 15px;
}

header h1 {
    font-size: 38px;
    letter-spacing: 8px;
    color: var(--blue);
    text-shadow:
        0 0 10px var(--blue-glow),
        0 0 25px var(--blue-glow);
}

header p {
    font-size: 11px;
    letter-spacing: 4px;
    margin-top: 8px;
    color: var(--muted);
}

header small {
    display: block;
    margin-top: 10px;
    font-size: 9px;
    letter-spacing: 2px;
    color: var(--blue-light);
    opacity: 0.7;
}


/* AI CORE */

.core {
    position: relative;
    width: 170px;
    height: 170px;
    margin: 35px auto 20px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.ring {
    position: absolute;
    border: 2px solid var(--blue);
    border-radius: 50%;
    box-shadow:
        0 0 12px var(--blue-glow),
        inset 0 0 12px var(--blue-glow);
}

.r1 {
    inset: 0;
    border-top-color: transparent;
    animation: spin 4s linear infinite;
}

.r2 {
    inset: 20px;
    border-bottom-color: transparent;
    border-left-color: var(--blue-light);
    animation: spin 2.5s linear infinite reverse;
}

.center {
    position: absolute;
    width: 35px;
    height: 35px;
    background: var(--blue);
    border-radius: 50%;
    box-shadow:
        0 0 15px var(--blue),
        0 0 35px var(--blue);
    animation: pulse 1.5s ease-in-out infinite;
}


/* CORE ANIMATIONS */

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

@keyframes pulse {
    50% {
        opacity: 0.4;
        transform: scale(0.8);
    }
}

.core-text {
    text-align: center;
    font-size: 11px;
    letter-spacing: 3px;
    color: var(--blue-light);
    text-shadow: 0 0 10px var(--blue-glow);
}


/* SYSTEM STATUS */

.status {
    border: 1px solid var(--border);
    background: var(--panel);
    padding: 15px;
    margin: 25px 0;
    border-radius: 12px;
    box-shadow: 0 0 15px rgba(56, 189, 248, 0.05);
}

.status h2 {
    font-size: 13px;
    letter-spacing: 2px;
    margin-bottom: 14px;
    color: var(--blue);
}

.row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10px;
    margin: 12px 0;
    color: var(--text);
}

.on {
    color: var(--green);
}

.off {
    color: var(--red);
}


/* CHAT WINDOW */

.chat {
    border: 1px solid var(--border);
    background: rgba(11, 25, 40, 0.65);
    height: 280px;
    overflow-y: auto;
    padding: 12px;
    font-size: 12px;
    border-radius: 12px;
    scroll-behavior: smooth;
}

.msg {
    margin: 10px 0;
    padding: 12px;
    border-left: 3px solid var(--blue);
    background: rgba(56, 189, 248, 0.08);
    border-radius: 5px;
    line-height: 1.8;
    overflow-wrap: anywhere;
    color: var(--text);
}

.msg.user {
    border-left-color: #E2E8F0;
    background: rgba(226, 232, 240, 0.07);
}


/* INPUT AREA */

.input-area {
    display: flex;
    gap: 8px;
    margin-top: 15px;
    padding-bottom: 20px;
}

input {
    flex: 1;
    min-width: 0;
    background: var(--panel);
    border: 1px solid var(--blue);
    border-radius: 8px;
    color: var(--text);
    padding: 13px;
    font-size: 11px;
    outline: none;
}

input:focus {
    box-shadow: 0 0 12px var(--blue-glow);
}

input::placeholder {
    color: var(--muted);
}

button {
    background: var(--blue);
    color: #020617;
    border: none;
    border-radius: 8px;
    padding: 12px 17px;
    font-weight: bold;
    font-size: 11px;
    cursor: pointer;
    transition: 0.2s;
}

button:active {
    transform: scale(0.96);
    box-shadow: 0 0 15px var(--blue);
}


/* MOBILE RESPONSIVENESS */

@media (max-width: 380px) {

    body {
        padding: 14px;
    }

    header h1 {
        font-size: 30px;
    }

    .core {
        width: 145px;
        height: 145px;
    }

    .row {
        font-size: 9px;
    }

    button {
        padding: 10px;
    }
}


/* SCROLLBAR */

.chat::-webkit-scrollbar {
    width: 4px;
}

.chat::-webkit-scrollbar-thumb {
    background: var(--blue);
    border-radius: 10px;
}


/* SELECTION */

::selection {
    background: var(--blue);
    color: #000;
}

