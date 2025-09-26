const fs= require ("fs");

// fs.readFile("example.txt", "utf8", (err, data) =>{
// if(err)
// {
// console. log (err)
// }
// else
// {
// console. log("file content :",data);
// }
// })



// fs.writeFile("new.txt","hello hi",(err)=>{
// if(err)
// {

// console.log (err)

// }
// else
// {

// console. log("file written success");

// }
// })




// fs.appendFile("new.txt","this is new data we have append",(err)=>{
// if(err)
// {

// console.log (err)

// }
// else
// {

// console. log("success");

// }
// })



// fs.unlink("new.txt",(err)=>{
// if(err)
// {

// console.log (err)

// }
// else
// {

// console. log(" delete success");

// }
// })




// fs.mkdir("sub.txt",(err)=>{
// if(err)
// {

// console.log (err)

// }
// else
// {

// console. log("folder created");

// }
// })


// fs.rmdir("sub.txt",(err)=>{
// if(err)
// {

// console.log (err)

// }
// else
// {

// console. log("folder deleted");

// }
// })


// if(fs.existsSync("example.txt"))
// {
//     console.log("exist")

// }
// else
// {
//     console.log("not exist")
// }    


fs.rename("demp.txt","demo.txt",(err)=>{
    if(err)
    {
        console.log(err)

    }
    else
    {
        console.log("success")
         
    }
})



