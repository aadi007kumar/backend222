const express=require('express')
const userRoutes = require("./routes/userRoutes")
const userReview = require("./routes/reviewRoutes")
const app=express();
//MiddleWare for checking the record if request coming  to server
app.use((req,res,next)=>{
    console.log(`Method: ${req.method} | Path: ${req.path}`);
    next();
})
//middleware applied to route->/user
// app.use("/user",(req,res,next)=>{
//     console.log(`Method: ${req.method} | Path: ${req.path}`);
//     next();
// })
//localhost:3000/user
app.use("/user",userRoutes);
app.use("/review",userReview);


app.listen(3000,()=>{
    console.log("Server is listening")
})