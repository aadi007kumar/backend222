const fs = require('fs');
const zlib = require('zlib');

const readStream = fs.createReadStream('input2.json');

const writeStream = fs.createWriteStream('input2.json.gz');

const com = zlib.createGzip();

readStream.on('data', (chunk) => {
    com.write(chunk);
});


com.on('data', (chunk) => {
    writeStream.write(chunk);
});

readStream.on('end', () => {
    com.end();
});

com.on('end', () => {
    writeStream.end();
});
