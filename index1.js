const express= require('express');
const app= express();
const PORT= 4000;
app.use(express.json());

const studentRoute=require("./ROUTES/studentRoute");

app.use("/student",studentRoute);

//access root project
app.get("/",(req,res)=>{
    res.send("NodeJS is Starting...!");
});

//startup server NodeJS
app.listen(PORT,()=>{
    console.log(`Sever is running with: http://localhost:${PORT}`);
});

// Sever StartUp NodeJS
module.exports=app;