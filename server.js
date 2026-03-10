const express=require("express")
const app=express()

app.use(express.json())

app.get("/",(req,res)=>{
res.send("African Novels API Running")
})

app.get("/novels",(req,res)=>{
res.json([
{title:"Village Love",author:"African Writer"},
{title:"Savannah Destiny",author:"African Writer"}
])
})

app.listen(3000,()=>{
console.log("Backend running on port 3000")
})
