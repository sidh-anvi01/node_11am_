
// const express=require("express")
// const fs=require("fs")
// const app=express() 


// // app.get("/" ,(req,res)=>{
// //     // res.send("this is server ")
// //     const user={
// //         name:"rohan",
// //         email:"rohan@gmail.com"
// //     }
// //     res.json({
// //         message:"login success",
// //         success:true,
// //         user

// //     })
// // })



// app.get("/",(req,res)=>{
//     fs.readFile("index.html","utf-8",(err,data)=>{
//         if(err) throw err 
//         res.send(data)
//     })
// })



// app.get("/login",(req,res)=>{
//     fs.readFile("login.html","utf-8",(err,data)=>{
//         res.send(data)
//     })
// })

// app.listen(9000,()=>{
//     console.log("serrver runnig on port 9000")
// })







// middelware: 


//  application level : 
// route level middelware :
// built in middelwares : 
//   express.josn():
//  multer :
// cors :



const express=require("express")


const app=express()


 function middelwareCheck(req,res,next){
    console.log("hello mildd. applications")
    next()
 }


 app.use(middelwareCheck)


function middelware(req,res,next){
console.log("this is route middelware ")
next()
}


app.get("/",(req,res)=>{
    res.send("hello api")
})
app.get("/about",middelware,(req,res)=>{
    res.send("middelware ")
})


app.listen(9000)