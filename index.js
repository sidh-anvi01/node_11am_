// console.log("hello node js ")
// console.log("hello node js ")
// console.log("hello node js ")
// console.log("hello node js ")
// console.log("hello node js ")
// console.log("hello node js ")
// console.log("hello node js ")
// console.log("hello node js ")
// console.log("hello node js ")
// console.log("hello node js ")





// const name=require("./26nov")
//  user=require("./26nov")

// console.log(name) 
// console.log(user)




// 3dec   routes :


// const express=require("express")
// const userRoutes=require("./routes/userRoutes")
// const productRoutes=require("./routes/productRoutes")
// const app=express()




// app.get("/",(req,res)=>{
//     res.send("api working ")
// })

// app.use("/userApi",userRoutes)
// app.use("/product",productRoutes)


// app.listen(9000)





const express=require("express")
const postRoutes=require("./routes/postRoutes")
const app=express()



app.get("/",(req,res)=>{
    res.send("this is health api")
})


app.use("/api/post",postRoutes)

app.listen(9000,()=>{
    console.log("this is runnign on port 9000")
})
