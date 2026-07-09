const fs = require('fs')
fs.readFile('input.txt','utf-8',(err,data)=>{
    
    if(err){
        console.log(err);
        return;
    }
    console.log(data);
    
})
fs.writeFile("output.txt","hello node",err=>{
    if(err) throw err;
    console.log("file written");

})
const readStream = fs.createReadStream("input.txt",{encoding:"utf-8",highWaterMark:10})
const writeStream = fs.createWriteStream("output1.txt");
readStream.pipe(writeStream);