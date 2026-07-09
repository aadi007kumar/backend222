const express=require('express')
const router=express.Router();
router.get("/reviews",(req,res)=>{
    res.send("Review Done");
})
router.get("/reviews/:id",(req,res)=>{
    const id = req.params.id;
    res.send("Review Done with id:" + id);
})
router.post("/reviews",(req,res)=>{
    res.send("New Review Done");
})
router.delete("/reviews/:id",(req,res)=>{
    const id = req.params.id;
    res.send("Review deleted with id: "+ id);
})
module.exports=router;