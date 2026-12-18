
const student = require("../models/Student");


// add new student
const addStudent=async(req,res)=>{
    try{
const {name,email,phone,age,course,address}=req.body;
// check existing student
const existingStudent=await student.findOne({email:email});
if(existingStudent){
    return res.status(400).json({
        message:"student already exists"
    })
}

// create student
const newstudent=new student({
    name,
    email,
    phone,
    age,
    course,
    address
})

// save student
await newstudent.save();
res.status(201).json({
    message:"student added successfully",
    student:newstudent
})


    }catch(error){
        res.status(500).json({
            message:"server error",
            error:error.message
        })
    }
}






// get all students
const getallstudents=async(req,res)=>{
    try{
const students=await student.find();
return res.status(200).json({
    message:"student fetched successfully",
    count:students.length,
    students
})



    }catch(err){
console.log(err);
return res.status(500).json({
    message:"server error"
})
    }
}

// get student by id
const getstudentById=async(req,res)=>{
    try{
const {id}=req.params;

const students=await student.findById(id)
if(!students){
    return res.status(404).json({
        message:"student not found"
    })
}

return res.status(200).json({
    message:"student fetched successfully",
    students
})

    }catch(error){
console.error(error);
return res.status(500).json({
    message:"server error"
})
    }
}



module.exports={addStudent,getallstudents,getstudentById}