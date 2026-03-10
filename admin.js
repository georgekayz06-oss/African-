const express=require("express")
const app=express()

app.get("/",(req,res)=>{
res.send("African Novels Admin Panel")
})

app.listen(4000,()=>{
console.log("Admin panel running on port 4000")
})
