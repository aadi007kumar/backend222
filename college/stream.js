//createReadStream->reads the data chunk by chunk
const fs=require('fs');
const readstream=fs.createReadStream('data.txt',{encoding:"utf-8",highWaterMark:10})
const writeStream=fs.createWriteStream("output.txt");
readstream.pipe(writeStream);
//readFile-reads the whole file at a single go{asynchronus way to read file}
//asynchronus-when all the synchornous operations are executed then if callback is ready to execute 
fs.readFile("input.txt","utf-8",(err,data)=>{
    if(err){
        console.log(err)
    }
    console.log(data);
});
fs.writeFile('output.txt','Hello NOde.js',err=>{
    if(err) throw err;
    console.log('File written succcessfully');
});
//synchronus way  to read file
const fs=require('fs');
const data=fs.readFile("input.txt","utf-8")
fs.readFile("input.txt","utf-8",(err,data)=>{
    console.log(data);
})
console.log(data);
console.log("After");
