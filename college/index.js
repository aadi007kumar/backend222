const ex=require('express');
const fs=require('fs');
const add=require('./math');

fs.writeFileSync('data.txt','Hii');
console.log('Done');
console.log(add(2,6));

//Timers

// function greet(){
//     console.log("Hello World!");
// }
// //setTimeout(greet, 1000);            //fn which takes fn as an input are called higher order fn's
// const intervalID=setInterval(greet,1000);

// setTimeout(()=>
//     clearInterval(intervalID)                   //takes object as an input
//     ,5000);

//Synchronus Callback function
function parentFunction(name,callback){
    callback();
    console.log("Hey "+name);
}
function randomFunction(){
    console.log("Hey I am callbackfunction");
}
parentFunction("Random String", randomFunction);
//Asynchronus callback function
function parentFunction(name,callback){
    setTimeout(callback,1000);
    console.log("Hey "+name);
}
function randomFunction(){
    console.log("Hey I am callbackfunction");
}
parentFunction("Random String", randomFunction);

