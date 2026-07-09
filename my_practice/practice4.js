const fs = require('fs')
const zlib = require('zlib')
const readStream = fs.createReadStream('input.json.gz')
const writeStream = fs.createWriteStream('output.json')
const gzip = zlib.createGunzip();
readStream.on('data',(chunk)=>{
    gzip.write(chunk);
})
gzip.on('data',(chunk)=>{
    writeStream.write(chunk)
})
readStream.on('end',()=>{
    gzip.end();
}); 
gzip.on('end',()=>{
    writeStream.end();
})