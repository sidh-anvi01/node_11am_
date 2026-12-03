const express=require("express")

const router=express.Router()



router.get("/productpage",(req,res)=>{
    res.send("this is all products api ")
})

router.get("/productfilter",(req,res)=>{
    res.send("this is profile ")
})


router.get("/settingproduct",(req,res)=>{
    res.send("this is user setting page ")
})
module.exports=router

