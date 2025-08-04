// toggle chat window
document.addEventListener("DOMContentLoaded", () => {
    const icon = document.getElementById("chatbot-icon");
    const container = document.getElementById("chat-container");
  
    icon.addEventListener("click", () => {
      container.style.display = container.style.display === "flex" ? "none" : "flex";
    });
  
    document.getElementById("send-btn").addEventListener("click", sendMessage);
  });
  
  function sendMessage() {
    const input = document.getElementById("user-message");
    const text = input.value.trim();
    if (!text) return;
  
    appendMessage("You: " + text, "user");
    input.value = "";
  
    fetch("/chatbot/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken")
      },
      body: JSON.stringify({ message: text })
    })
      .then(res => res.json())
      .then(data => appendMessage("Bot: " + data.response, "bot"))
      .catch(() => appendMessage("Bot: Sorry, something went wrong.", "bot"));
  }
  
  function appendMessage(msg, cls) {
    const messages = document.getElementById("chat-messages");
    const div = document.createElement("div");
    div.className = cls;
    div.innerText = msg;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }
  
  function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== "") {
      document.cookie.split(";").forEach(c => {
        c = c.trim();
        if (c.startsWith(name + "=")) {
          cookieValue = decodeURIComponent(c.slice(name.length + 1));
        }
      });
    }
    return cookieValue;
  }
  