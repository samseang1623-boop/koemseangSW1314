const express= require("express");
const router= express.Router();

const {getAllStudent,createStudent, getStudentByID}= require("../CONTROLLER/studentController");

//1. Using method GET + Status 200
router.get("/", getAllStudent);

//2. Using method POST + STATUS 201
router.post("/", createStudent);

//3. Using Method GET 
router.get("/:id", getStudentByID);

module.exports=router;