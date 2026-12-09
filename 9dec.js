
const  express=require("express")

const app=express()

app.use(express.json())

app.post("/user",(req,res)=>{
const name=req.body.name
const email=req.body.email
const password=req.body.password

    // console.log(req.body)
    // res.send(req.body)
    console.log({name,email,password})
    res.send({name,email,password})

})


app.listen(9000)