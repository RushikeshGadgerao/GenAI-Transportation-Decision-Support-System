const API = "http://127.0.0.1:5000";

document.getElementById("chatbot-toggle").onclick = toggleChat;

function toggleChat() {
  const bot = document.getElementById("chatbot");
  bot.style.display = bot.style.display === "block" ? "none" : "block";
}

function sendMessage() {
  const text = document.getElementById("chatText").value;
  const role = document.getElementById("chatRole").value;

  if (!text) return;

  addMessage(text, "user");
  document.getElementById("chatText").value = "";

  fetch(API + "/ai/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      role: role,
      message: text
    })
  })
  .then(res => res.json())
  .then(data => addMessage(data.reply, "bot"))
  .catch(() => addMessage("Backend not connected", "bot"));
}

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = type === "user" ? "user-msg" : "bot-msg";
  div.innerText = text;
  document.getElementById("chatMessages").appendChild(div);
}
