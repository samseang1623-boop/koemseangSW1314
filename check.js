require("dotenv").config();
const axios = require("axios");

// Check on file .env correct>
if (process.env.CHAT_ID && process.env.BOT_TOKEN) {
    console.log("File env loaded chatid & bottoken successfully");
    console.log("1. CHAT_ID     : ", process.env.CHAT_ID);
    console.log("2. BOT_TOKEN   : ", process.env.BOT_TOKEN);
} else {
    console.log("Error loading env file, please check again");
}

// Create function get TelegramBot() -> access username bot
async function getTelegramBot() {
    try {
        const url = `https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`;
        const response = await axios.get(url);

        const productid=1,productname="COCA COLA",price=3,quantity=100,description="Add Coca Cola",created="05-12-2026";
        const amount= price*quantity;
        const formatid= productid.toString().padStart(3,0);
        const USDollar= new Intl.NumberFormat("en-US",{
            style:"currency",currency:"USD"
        });

        const message= `
        <b>========== PRODUCT INFORMATION ==========</b>
        1. PRODUCT ID   :   ${productid}
        2. PRODUCT NAME :   <b>${productname}</b>
        3. PRICE        :   <u>${USDollar.format(price)}</u>
        4. QUANTITY     :   <s>${quantity}Units</s>
        5. AMOUNT       :   <i>${USDollar.format(amount)}</i>
        6. DESCRIPTION  :   <a href="https://www.coca-cola.com/kh/kh">${description}</a>
        7. CREATED      :   <code>${created}</code>
        <b><i>========== END OF PRODUCT ==========</i></b>
        `;
        
        await axios.post(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
            chat_id: process.env.CHAT_ID,
            text: message,
            parse_mode: "HTML"

        });

        if (response.data.ok) {
            console.log("NodeJS connected to Telegram BOT successfully");
            console.log("Username BOT: ", response.data.result.username);
        }
    } catch (error) {
        console.error("Error connecting to Telegram BOT:", error.message);
    }
}

//Call function getTelegramBot()
getTelegramBot();
