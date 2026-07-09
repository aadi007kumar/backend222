const express = require('express');
const app = express();
//Route for localhost:3000
app.get("/login",(req,res)=>{
    res.send("Hi, I am using Express")
})
//create a route for /homepage
app.get("/home",(req,res)=>{
    res.send("Hi, This is Home page")
})
//create a route method=POST
app.post("/register",(req,res)=>{
    res.send("Hi, This is Register page")
})
//create a route method:delete, /student/123
app.delete("/student/:ID",(req,res)=>{
    const id = req.params.ID;
    res.send("Hi, user deleted with id " + id);
})
app.listen(3000,()=>{
    console.log("Server running on 3000")
})