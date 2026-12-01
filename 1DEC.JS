
const express=require("express") 

const app=express()


// function middelware(req,res,next){
//     console.log("this is middelwarfe ")
//     next()
// }

// app.use(middelware)




// application level middelware :

// app.use((req,res,next)=>{
//     console.log("this is application level middelware ")\
// next()
// })





// routes level mmiddelware : 


function home(req,res,next){
    console.log("this is home middelware ")
    next()
}


app.get("/",(req,res)=>{
    res.send("this is homw ")
})

app.get("/home",home,(req,res)=>{
    res.send("hello home page ")
})

app.listen(9000,()=>{
    console.log("server runnig on port 9000")
})

