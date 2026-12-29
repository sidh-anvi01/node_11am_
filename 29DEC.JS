const express=require("express")
const mongoose =require("mongoose")

const app=express()


app.use(express.json())


// connecttions : 

mongoose.connect("mongodb://localhost:27017/newDec")
.then(()=>console.log("database conected "))
.catch(()=>console.log("conection falied "))


// schema : user :
 

const UserSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    phone:Number
})



// model : 


const user=mongoose.model("user",UserSchema)


// api :


app.post("/register",async(req,res)=>{
    let User=new user(
        name=req.body.name,
        email=req.body.email,
        password=req.body.password,
        phone=req.body.phone
    )

 try{
    let data =await User.save()
 console.log(data)
 res.send("success")

 }catch{
    console.log("error while registring ")
 }
 
     

})





app.listen(9000)