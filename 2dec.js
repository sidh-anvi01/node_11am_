const express = require("express")
const app = express()

function middelware(req, res, next){
    console.log("middleware has started")
    next()
}


app.use(middelware);

app.get("/", (res, req)=>{
    
})

app.listen(8000)