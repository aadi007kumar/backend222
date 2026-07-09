const fs = require('fs')

fs.readFile('Demo.json',"utf-8",(err,data)=>{
    if(err){
        console.log(err)
    }
    
    console.log(JSON.parse(data));
});