require("dotenv").config();
const express= require("express");
const app=express();
const PORT=5000;
const path=require("path");
const userRoute=require("./ROUTES/userRoute");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"PUBLIC")));

app.use("/",userRoute);
app.get("/",(req,res)=>{
    res.sendFile(path.join(--dirname,"PUBLIC","index.html"));
});
// Server StartUp NodeJS :
app.listen(PORT,()=>{
    console.log(`Server is running
        with: http://localhost:${PORT}`);
});