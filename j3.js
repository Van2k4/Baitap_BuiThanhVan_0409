
function escapeHTML(text) {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
}


let messages = JSON.parse(localStorage.getItem('chat_messages')) || [];

const chatBox = document.getElementById('chatBox');
const form = document.getElementById('chatForm');
const input = document.getElementById('messageInput');

function renderMessages() {
    chatBox.innerHTML = '';
    messages.forEach(msg => {
        const div = document.createElement('div');
        div.classList.add('message');
        div.classList.add(msg.from === 'user' ? 'user' : 'bot');
        div.innerHTML = `<div>${escapeHTML(msg.text)}</div>
            <div class="timestamp">${msg.time}</div>`;
        chatBox.appendChild(div);
    });
    chatBox.scrollTop = chatBox.scrollHeight; 
}

function addMessage(text, from) {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    messages.push({ text, from, time: timeString });
    localStorage.setItem('chat_messages', JSON.stringify(messages));
    renderMessages();
}

form.addEventListener('submit', e => {
    e.preventDefault();
    const userText = input.value.trim();
    if (!userText) return;

    addMessage(userText, 'user');
    input.value = '';


    setTimeout(() => {
        addMessage("Bot: Tôi đã nhận tin nhắn của bạn!", 'bot');
    }, 2000);
});

renderMessages();
