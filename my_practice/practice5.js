const http = require('http')
const server = http.Server();
server.on('request',(req, res)=>{
    console.log(req.method)
})
server.listen(3000,()=>{
    console.log("hey!!")
})