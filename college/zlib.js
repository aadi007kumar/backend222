// --- File compression using Node.js streams and zlib ---

const fs = require('fs');
// zlib: built-in module for compression/decompression (gzip, deflate, etc.)
const zlib = require('zlib');

// Create a readable stream: reads "input.txt" in chunks (efficient for large files)
const readStream = fs.createReadStream('input.txt');

// Create a writable stream: writes compressed output to "input.txt.gz"
const writeStream = fs.createWriteStream('input.txt.gz');

// createGzip() returns a transform stream: data in → compressed → data out
// (Stored as "gzip" so we don't shadow the zlib module name)
const gzip = zlib.createGzip();

// --- Pipeline: readStream → gzip → writeStream ---

// When we receive a chunk of data from the file, feed it into the gzip compressor
readStream.on('data', (chunk) => {
    gzip.write(chunk);
});

// When gzip outputs compressed data, write that chunk to the .gz file
gzip.on('data', (chunk) => {
    writeStream.write(chunk);
});

// When the file has been fully read, signal gzip that no more input is coming
readStream.on('end', () => {
    gzip.end();
});

// When gzip has finished compressing everything, close the output file
gzip.on('end', () => {
    writeStream.end();
});