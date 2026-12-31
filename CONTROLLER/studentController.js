const liststudent = require("../MODEL/studentModel");

// 1. Create getAllStudent() -> Status 200 -> Success
const getAllStudent = (req, res) => {
    return res.status(200).json({
        status: 200,
        message: "Student get successfully",
        data: liststudent
    });
}

// 2. Create createStudent() -> POST(Status:201) -> Create
const createStudent = (req, res) => {
    const { studentname, gender, age, subject, payment } = req.body;
    const newStudent = {
        studentid: liststudent.length + 1,
        studentname: studentname.trim(),
        gender: gender,
        age: age,
        subject: subject,
        payment: payment
    }
    liststudent.push(newStudent);
    return res.status(201).json({
        status: 201,
        message: "Student created successfully",
        data: newStudent
    });
}
//3. Create getStudentByID()->(Status: 400, 404, 200)
const getStudentByID=(req,res)=>{
    const id = Number(req.params.id);
    //A. Set Status code: 400 => Bad Request
    if(!Number.isInteger(id)|| id<0){
        return res.status(400).json({
            status:400,
            message:"StudentID must be integer not string"
        });
    }
    const findstudent= liststudent.find(
        s => s.studentid === id
    );
    //B. Set Status code: 404 => Not Found
    if(!findstudent){
        return res.status(404).json({
            status:404,
            message:"Student ID Not Found!, check again."
        });
    }
    //C. Set Status code: 200 => GET ID Success
    return res.status(200).json({
        status:200,
        message:"Student get id successfully!",
        data:findstudent
    });
}

module.exports = {
    getAllStudent,
    createStudent,
    getStudentByID
}
