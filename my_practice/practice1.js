function test(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve("data");
            },1000);
        })
    
}
async function test1(){
    try{
        const ab = await test()
        console.log(ab)
    }catch(error){
        console.error(error)
    }
}
test1();
