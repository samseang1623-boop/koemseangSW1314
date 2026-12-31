const express=require("express");
const router= express.Router();
const axios= require("axios");

router.post("/sendMessage",async(req,res)=>{
    try {
        const{fullname,email,position,description} =req.body;
        console.log("User recevice data...");
        const message=`
        <b>===============User informaton form===============</b>
        1. Fullname     :<b><i>${fullname}</i></b>
        2. Email        :<s>${email}</s>
        3. Position     :<u>${position}</u>
        4. Description  :<code>${description}</code>
        5. Open Link    :<a href="https://pixabay.com/">Open</a>
        <b>===============End of information===============</b>
        `;
        const response= await axios.post(
            `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
            {
                chat_id: process.env.chat_id,text:message,parse_mode:"HTML"
            }
        );
        console.log(response.data);
        console.log("User send to Telegram successfully");
    } catch (error) {
        console.error("Error send message",error);
    }
});

module.exports=router;