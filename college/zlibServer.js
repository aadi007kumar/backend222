const http = require('http');
const fs = require('fs');
const zlib = require('zlib');

http.createServer((req, res) => {

    
    if (req.url === "/compress") {

        const readStream = fs.createReadStream('input2.json');

        const writeStream = fs.createWriteStream('input2.json.gz');

        const gzip = zlib.createGzip();

        
        readStream.pipe(gzip).pipe(writeStream);

        writeStream.on('finish', () => {
            res.end("File compressed successfully");
        });
    }

    
    else if (req.url === "/decompress") {

        const readStream = fs.createReadStream('input2.json.gz');

        const writeStream = fs.createWriteStream('output.json');

        const decom = zlib.createGunzip();

        
        readStream.pipe(decom).pipe(writeStream);

        writeStream.on('finish', () => {
            res.end("File decompressed successfully");
        });
    }

    else {
        res.end("Visit /compress or /decompress");
    }

}).listen(3000, () => {
    console.log("Server running on port 3000");
});