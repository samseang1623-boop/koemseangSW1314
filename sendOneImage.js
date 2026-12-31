require("dotenv").config();
const axios=require("axios");
const FormData=require("form-data");
const fs=require("fs"); //fs = file system
const path=require("path");
const API=`https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const chatId= process.env.CHAT_ID;

async function sendOneImage(imagepath) {
    try{
        const form= new FormData();
        form.append("chat_id",chatId);
        form.append("photo",fs.createReadStream(imagepath));
        form.append("caption",
            `ក្រុមហ៊ុនធានារ៉ាប់រងអាយុជីវិត សម្រាប់ប្រជាជនកម្ពុជា`
        );
        const response= await axios.post(
            `${API}/sendPhoto`,form,
            {
                headers:form.getHeaders()
            } 
        );
        console.log(response.data);
        console.log("Image sent successfully!");
    }catch (error){
        console.error("Error send images",error);
    }
}
const listimage=path.join(__dirname,"PHOTO","1.jpg");
if(!fs.existsSync(listimage)){
    console.log("Image not found!");
}else{
    sendOneImage(listimage);
}