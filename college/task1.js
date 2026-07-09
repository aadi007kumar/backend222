const http = require('http')
const server = http.createServer((req,res)=>{
    console.log(`Request came on ${req.url}`);
    const fullUrl = new URL(req.url,"http://localhost:3000");
    console.log(fullUrl);
    console.log(fullUrl.protocol);
    console.log(fullUrl.host);
    console.log(fullUrl.port);
    console.log(fullUrl.pathname);
    console.log(fullUrl.pathname.split("/"));
    //fetch product id
    //fetch query string 

});

server.listen(3000,()=>{
    console.log("Server on 3000")
})
