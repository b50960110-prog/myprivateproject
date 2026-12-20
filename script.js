// Jargon AI - Fixed for GitHub Pages, no /api/chat, no OpenAI
const chatBox = document.getElementById('chat-box') || document.getElementById('chatBox') || document.getElementById('messages') || document.querySelector('.chat-box');
const input = document.getElementById('user-input') || document.getElementById('userInput') || document.getElementById('message-input') || document.querySelector('input[type="text"], textarea');
const sendBtn = document.getElementById('send-btn') || document.getElementById('sendBtn') || document.getElementById('send-button') || document.querySelector('button');

function addMsg(text, className) {
  const div = document.createElement('div');
  div.className = className;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  return div;
}

async function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  addMsg(message, 'user-msg');
  input.value = '';

  const loading = addMsg('Thinking...', 'ai-msg');

  try {
    const prompt = 'You are Jargon AI, a helpful assistant. Answer clearly and briefly. User: ' + message;
    const res = await fetch('https://text.pollinations.ai/' + encodeURIComponent(prompt));
    const reply = await res.text();
    loading.textContent = reply || 'No reply. Try again.';
  } catch (e) {
    loading.textContent = 'Connection failed. Check internet and try again.';
  }
  chatBox.scrollTop = chatBox.scrollHeight;
}

if (sendBtn) sendBtn.addEventListener('click', sendMessage);
if (input) input.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    sendMessage();
  }
});
