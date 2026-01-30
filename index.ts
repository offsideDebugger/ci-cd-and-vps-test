import express from 'express'
import cors from 'cors'
const app=express();
const PORT=3069;

app.use(cors())
app.use(express.json())

app.get("/",async (req,res)=>{
    res.json({
        msg:"Hello from server"
    })
})

app.post("/test",async(req,res)=>{
    const name=req.body.name;
    console.log(`${name} is here it seems.`)
    res.json({
        msg:`Hello from server to ${name}`
    })
})

app.listen(PORT,async()=>{
    console.log(`App is running on port:${PORT}`)
})