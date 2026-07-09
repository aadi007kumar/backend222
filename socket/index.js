const express = require('express')
const app = express()
const {Server} = require('socket.io'); //Server class
const PORT = process.env.PORT || 3000;

//localhost:3000/index.html->HTML Page
app.use(express.static("public"))
const server=app.listen(PORT,()=>{
    console.log(`Server is listening on http://localhost:${PORT}`)
});
const io = new Server(server);

io.on("connection",(socket)=>{
    console.log("User connected: "+socket.id)
    socket.on("send",(message)=>{
        console.log("Recieved msg: " + message);
        io.emit("message",message);    //broadcast the msg to everyone
    })
    //socket.emit()     sends the msg to that person from whom i've recieved the msg
})
