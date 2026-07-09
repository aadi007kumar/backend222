const http=require('http')
const server = http.createServer((req,res)=>{
    console.log(`Request came on this url ${req.url}`);
    const fullUrl = new URL(req.url,"https://localhost:3000")
    console.log(fullUrl.host);                                  //.get("key") gets me the query string of mentioned key
    res.end("OKAY")
    const split = fullUrl.pathname.split('/')                                  //.get("key") gets me the query string of mentioned key
    console.log(split);
});
server.listen(3000,()=>{
    console.log("server is running on port 3000")
})
//http://localhost:3000/224bv/monday?topic=sending+data+from+server
//http://localhost:3000/224bv/2?topic=sending+data+from+server
//topic=sending+data+from+server ----> query string
//"keyword before ?" is route parameter