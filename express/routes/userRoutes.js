//user routes for locahost:3000/user
const express=require('express')
const router=express.Router();
//Routes
//Method:GET | Path: /display
router.get("/display",(req,res)=>{
    res.send("Username: Aadi");
})
//Method:POST | Path: /register
router.post("/register",(req,res)=>{
    res.send("User registerd succesfullly");
})
//Method:DELETE | Path: /id
router.delete("/:id",(req,res)=>{
    const id = req.params.id;
    res.send("User deleted with ID: "+id);
})

module.exports=router;