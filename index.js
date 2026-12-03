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


const express=require("express")
const userRoutes=require("./routes/userRoutes")
const productRoutes=require("./routes/productRoutes")
const app=express()




app.get("/",(req,res)=>{
    res.send("api working ")
})

app.use("/userApi",userRoutes)
app.use("/product",productRoutes)


app.listen(9000)


