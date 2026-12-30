const express = require("express")
const app = express()
const cors = require("cors")

app.use(cors({
    origin:["http://localhost:5500","http://127.0.0.1:5500"]
}))
const students = [
    { id: 1, name: "Rahul", course: "MERN", status: "Active" },
    { id: 2, name: "Priya", course: "Java", status: "Active" },
    { id: 3, name: "Aman", course: "MERN", status: "Inactive" },
    { id: 4, name: "Sneha", course: "Python", status: "Active" }
];
app.get("/api/students",(req,res)=>{
    return res.status(200).json(students)
})
app.get("/api/students/active",(req,res)=>{
    return res.status(200).json(students.filter((e)=>e.status=="Active"))
})
app.get("/api/students/inactive",(req,res)=>{
    return res.status(200).json(students.filter((e)=>e.status=="Inactive"))
})
app.get("/api/students/count",(req,res)=>{
    return res.status(200).json({ count: students.length })
})

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
})