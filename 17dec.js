
const express=require("express")
const mongoose = require("mongoose")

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




app.post("/create",async(req,res)=>{
    // const {name,email,password}=req.body

    let user=new User({
        name:req.body.name,
        email:req.body.email,
        password:req.body.password
    })



    try{
        let data=await user.save()
        console.log(data)
        res.send(data,"success")
    }catch{
        console.log("error saving data")
}

})



app.get("/user",async(req,res)=>{
    try{
        const userList=await User.find({})
        if(!userList){
            return res.json({message:"no user found"})
        }
        return res.json({
            // message:""
            userList
        })
    }
    catch(err){
        console.log(err)
    }
})



app.listen(9000)