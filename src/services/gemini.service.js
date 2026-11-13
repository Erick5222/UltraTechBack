const geminiProvider = require('../providers/gemini.provider');
const geminiConfig = require('../config/gemini.config');

async function sendChatMessage(messages = []) {
  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error('messages is required');
  }

  const reply = await geminiProvider.generateContent(messages);

  return {
    reply,
    model: geminiConfig.model,
  };
}

module.exports = {
  sendChatMessage,
};
