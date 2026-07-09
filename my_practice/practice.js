//creating a promise
const myPromise = new Promise((resolve,reject)=>{
    let success= True;
    if(success){
        resolve("Recieved")
    }else{
        reject("data  rejected")
    }

});
//consuming a promise
myPromise 
.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error)
})
.finally(()=>{
    console.log("Done")
})