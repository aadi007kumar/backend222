const fs = require('fs');
const zlib = require('zlib');

const readStream = fs.createReadStream('input2.json.gz');

const writeStream = fs.createWriteStream('output.json');

const decom = zlib.createGunzip();

readStream.on('data', (chunk) => {
    decom.write(chunk);
});


decom.on('data', (chunk) => {
    writeStream.write(chunk);
});

readStream.on('end', () => {
    decom.end();
});

decom.on('end', () => {
    writeStream.end();
});

//readstream.pipe(gzip).pipe(writeStream)       to do all the tasks in one single line & same in decompression
