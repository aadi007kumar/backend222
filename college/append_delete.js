const fs = require('fs');

// Append text to a file
fs.appendFile('file.txt', 'new data\n', (err) => {
  if (err) throw err;
  console.log('Data appended!');
});

// Synchronous
//fs.unlinkSync('file.txt');

// Asynchronous
fs.unlinkSync('file.txt', (err) => {
  if (err) throw err;
  console.log('File deleted!');
});

// Promise-based
//fs.promises.unlink('file.txt');