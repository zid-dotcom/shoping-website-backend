const usermodel=require('../models/usermodel')
const JWT=require('jsonwebtoken')


exports.userLogin=async(req,res)=>{
    try{
        const {email,password}=req.body
        const existing= await usermodel.findOne({email,password})
        console.log(existing);
        
        if(existing){
            const token=JWT.sign({userId:existing._id},process.env.SECRETKEY)
            res.status(201).json({token,user:existing.username})


        }
        else{
            res.status(401).json("invalid username or password")

        }




    }
    catch(err){
        res.status(401).json(err)
    }
}


exports.userRegister=async(req,res)=>{
    try{
         const {username,email,password}=req.body

    const existing=await usermodel.findOne({email})
    if(existing){
        res.status(406).json("user already exits")
        
    }
    else{
        const newuser =new usermodel({username,email,password})
        await newuser.save()
        res.status(201).json(newuser)
    }

    }
    catch(err){
        res.status(401).json(err)
    }
   

}