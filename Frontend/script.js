
/* ==========================================
   AAIM - ARJUN'S AI MODEL
   AI ENGINE + CONVERSATION MEMORY
========================================== */


// 1. GEMINI CONFIGURATION

const API_KEY = "PASTE_YOUR_GEMINI_API_KEY_HERE";

const MODEL = "gemini-3.8-flash";

const API_URL =
`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;


// 2. DOM ELEMENTS

const chat = document.getElementById("chat");
const input = document.getElementById("msg");
const sendBtn = document.getElementById("send");


// 3. MEMORY CONFIGURATION

const MEMORY_KEY = "aaim_conversation_v1";

const MAX_MESSAGES = 20;

let conversation = [];

let isThinking = false;


// 4. LOAD SAVED MEMORY

function loadMemory() {

    try {

        const saved = localStorage.getItem(MEMORY_KEY);

        conversation = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(conversation)) {
            conversation = [];
        }

    } catch (error) {

        conversation = [];

        console.error("Memory loading error:", error);

    }

}


// 5. SAVE MEMORY

function saveMemory() {

    try {

        conversation = conversation.slice(-MAX_MESSAGES);

        localStorage.setItem(
            MEMORY_KEY,
            JSON.stringify(conversation)
        );

    } catch (error) {

        console.error("Memory saving error:", error);

    }

}


// 6. DISPLAY MESSAGE

function add(text, who) {

    const d = document.createElement("div");

    d.className = "msg " + who;

    d.innerText = text;

    chat.appendChild(d);

    chat.scrollTop = chat.scrollHeight;

    return d;

}


// 7. RESTORE CHAT HISTORY

function restoreChat() {

    chat.innerHTML = "";

    if (conversation.length === 0) {

        add(
            "AAIM: Good day, Arjun! I am ready to assist you.",
            "ai"
        );

        return;

    }

    conversation.forEach(message => {

        const name =
            message.role === "user" ? "YOU" : "AAIM";

        const who =
            message.role === "user" ? "user" : "ai";

        add(name + ": " + message.parts[0].text, who);

    });

}


// 8. SEND MESSAGE TO GEMINI

async function askAAIM() {

    const text = input.value.trim();

    if (!text || isThinking) return;

    if (
        !API_KEY ||
        API_KEY === "PASTE_YOUR_GEMINI_API_KEY_HERE"
    ) {

        add("AAIM: API key is not configured.", "ai");

        return;

    }

    isThinking = true;

    sendBtn.disabled = true;

    input.disabled = true;

    // Display user message

    add("YOU: " + text, "user");

    input.value = "";

    // Loading indicator

    const loading = add(
        "AAIM: Thinking...",
        "ai"
    );

    try {

        // Prepare conversation context

        const contents = [
            ...conversation,
            {
                role: "user",
                parts: [{ text: text }]
            }
        ];

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": API_KEY
            },

            body: JSON.stringify({

                systemInstruction: {
                    parts: [{
                        text:
                        "You are AAIM, Arjun's personal AI assistant. " +
                        "Address him as Arjun or Sir when appropriate. " +
                        "Be intelligent, helpful, friendly and concise. " +
                        "Use previous conversation messages to understand context."
                    }]
                },

                contents: contents,

                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 2048
                }

            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.error?.message ||
                "Gemini API error: " + response.status
            );

        }

        const answer = data.candidates?.[0]?.content?.parts
            ?.map(part => part.text || "")
            .join("")
            .trim();

        if (!answer) {

            throw new Error(
                "No response received from Gemini."
            );

        }

        // Remove loading message

        loading.remove();

        // Display AI response

        add("AAIM: " + answer, "ai");

        // Save both sides of conversation

        conversation.push(
            {
                role: "user",
                parts: [{ text: text }]
            },
            {
                role: "model",
                parts: [{ text: answer }]
            }
        );

        saveMemory();

    }

    catch (error) {

        loading.innerText =
            "AAIM ERROR: " + error.message;

        console.error(error);

    }

    finally {

        isThinking = false;

        sendBtn.disabled = false;

        input.disabled = false;

        input.focus();

    }

}


// 9. SEND BUTTON

sendBtn.addEventListener("click", askAAIM);


// 10. ENTER KEY SUPPORT

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        askAAIM();

    }

});


// 11. CLEAR MEMORY BUTTON

const clearBtn = document.createElement("button");

clearBtn.innerText = "CLEAR MEMORY";

clearBtn.type = "button";

clearBtn.style.marginTop = "10px";

clearBtn.style.background = "#F87171";

clearBtn.style.color = "#000";

clearBtn.style.width = "100%";

clearBtn.addEventListener("click", function() {

    if (isThinking) return;

    const confirmed = confirm(
        "Sir, do you want to clear all AAIM conversation memory?"
    );

    if (!confirmed) return;

    conversation = [];

    localStorage.removeItem(MEMORY_KEY);

    restoreChat();

});

document.querySelector(".input-area")
    .insertAdjacentElement("afterend", clearBtn);


// 12. INITIALIZE AAIM

loadMemory();

restoreChat();

console.log("AAIM AI ENGINE INITIALIZED");

console.log("AAIM MEMORY:", conversation.length, "messages");



