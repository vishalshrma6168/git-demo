const  { addStudent, getallstudents, getstudentById }=require( "../controllers/studentController")

const express=require("express")
const router=express.Router()


router.post("/add",addStudent)
router.get("/",getallstudents)
router.get("/:id",getstudentById)
module.exports=router;
