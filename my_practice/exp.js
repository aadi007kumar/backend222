const express = require('express')
const app = express();
app.use(express.json());
app.post("/student",(req,res)=>{
    const user = {
        
    }
})
app.get("/student",(req,res)=>{
    res.send("student created")
})
app.get("/student/:id",(req,res)=>{
    const id = req.params.id;
    res.send(`student created with id ${id}`);
})
app.listen(3000,()=>{
    console.log("server listening");
})
