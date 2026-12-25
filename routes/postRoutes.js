const express=require("express")

const router=express.Router()



router.get("/postpage",(req,res)=>{
    res.send("this is all post api ")
})

router.get("/postsetting",(req,res)=>{
    res.send("this is post ")
})


router.get("/allpost",(req,res)=>{
    res.send("this is user post page ")
})
module.exports=router

