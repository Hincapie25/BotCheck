export async function handleMessage(bot, msg) {
  const chatId = msg.chat.id;
  const text = msg.text?.toLowerCase();

  if (text.includes('hola')) {
    bot.sendMessage(chatId, '👋 Hola, soy Botcheck. Pregúntame por motos 🚀');
  } else if (text.includes('moto')) {
    bot.sendMessage(chatId, '🏍️ Te recomiendo una Yamaha MT-07, excelente cilindraje!');
  } else {
    bot.sendMessage(chatId, "❓ No entendí, prueba escribir 'moto' o 'hola'.");
  }
}

