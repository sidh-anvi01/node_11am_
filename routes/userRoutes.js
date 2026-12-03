const express=require("express")

const router=express.Router()



router.get("/Alluser",(req,res)=>{
    res.send("this is all user api ")
})

router.get("/profile",(req,res)=>{
    res.send("this is profile ")
})


router.get("/userSetting",(req,res)=>{
    res.send("this is user setting page ")
})
module.exports=router

