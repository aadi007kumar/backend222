const http = require('http')
const server = new http.Server();
server.on('request',(req,res)=>{
    if(req.url=='/home'){
        res.statusCode=200;
        res.end('Welcome to home page')
    }else if(req.url=='/about'){
        res.statusCode=200;
        res.end('This is about page')
    }else if(req.url=='/contact'){
        res.statusCode=200;
        res.end('contact us at test@example.com')
    }else{
        res.statusCode=404;
        res.end('Page not found')
    }

})
server.listen(2000,()=>{
    console.log('server is active on port 2000');
})

//local-host --
//            v
//           