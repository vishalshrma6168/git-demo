const express=require("express")
const dotenv=require("dotenv")
const cors=require("cors")
dotenv.config()
const studentRoutes=require("./routes/studentRoute")

const connectDB = require("./config/db")
const app=express()
// middleware
app.use(cors())
app.use(express.json())

connectDB();
// student route
app.use("/api/students",studentRoutes)

// default routes
app.get("/",(req,res)=>{
res.send("student management system api running")
})

// server
const port =4000
app.listen(port,()=>{
    console.log("server is running on port 4000")
})