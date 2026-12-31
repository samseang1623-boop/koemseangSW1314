require("dotenv").config();
const axios = require("axios");
const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
let offset = 0;

async function runbotreply() {
    try {
        const response = await axios.get(`${API}/getUpdates`, {
            params: { offset, timeout: 30 }
        });
        for (const u of response.data.result) {
            offset = u.update_id + 1;
            if (u.message?.text) {
                const chatId = u.message.chat.id;
                const text = u.message.text.toLowerCase();
                let reply = "I don't understand your word!";
                if (text == "hi") reply = "Hello, Mr/Mss";
                else if (text == "how are you?") reply = "I'm fine, thanks!";
                else if (text == "what is your name?") reply = "I'm BOT Telegram";
                else if (text == "where are you studying?")
                    reply = "I am studying at SETEC Institute";
                await axios.post(`${API}/sendMessage`, {
                    chat_id: chatId,
                    text: reply
                });
            }
        }
    } catch (error) {
        console.log("Error bot reply", error);
    }
    setTimeout(runbotreply, 10000);
}

runbotreply();
