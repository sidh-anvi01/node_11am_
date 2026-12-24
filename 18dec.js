
const express=require("express")
const mongoose = require("mongoose")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const app=express()



app.use(express.json())
//  database connectrt :

mongoose.connect("mongodb://aaspverma_db_user:Xw4aVaM243cKSWNQ@ac-r0vtu62-shard-00-00.uwou6co.mongodb.net:27017,ac-r0vtu62-shard-00-01.uwou6co.mongodb.net:27017,ac-r0vtu62-shard-00-02.uwou6co.mongodb.net:27017/?ssl=true&replicaSet=atlas-hvj8lc-shard-0&authSource=admin&appName=Cluster0")
.then(()=>console.log("database connected"))
.catch(()=>console.log("connnection failed "))





// schema : 

 const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String
 })


//  model : 

const User=mongoose.model("users",userSchema)



app.post("/register",async(req,res)=>{
    const {name,email,password}=req.body


    let existingUser= await User.findOne({email})

   if(existingUser){
    return res.json("email already exist ")
   }

   const hashedPassword=await bcrypt.hash(password,10)

   let data= new User({
name,email,password:hashedPassword
   })

 let result=await data.save()
 console.log(result)
 res.json("user registred successfully ")



})




app.post("/login",async(req,res)=>{
   const {email,password}=req.body
 
   try{
      const user=await User.findOne({email})

 
  if(!user){
   return res.json({
      message:"user not found "
   })
  }


  const pass=await bcrypt.compare(password,user.password)

  if(!pass){
   return  res.json({
      message:"password not matched "
   })
  }


  const token=jwt.sign({id:user._id},"you_secret_key",{expiresIn:'1h'})

  return res.json({
   success:true,
   token,
   message:"login success"
  })

   }
   catch(err){
      console.log("err")
      res.json({
         message:"server error"
      })
   }

    
})

app.listen(9000)