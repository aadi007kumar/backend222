const http = require('http');
const server = new http.Server();
server.on('request',(req,res)=>{
    res.write("Hi from Me\n");         //sends response to client
    res.write('Hi from aaddii');
    res.end();                      //completes the response
});
server.listen(3000,()=>{
    console.log("Server listening at port 3000");
});
//each time request is 