require('dotenv').config()

const express=require('express')
const server=express()
require('./connect/connect')
const router=require('./routes/router')
const cors=require('cors')
server.use(cors())
server.use(express.json())
server.use(router)

const PORT=3000

server.listen(PORT,()=>{
    console.log(`server is running at : ${PORT}`);
    
})



