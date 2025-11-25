const jwt=require('jsonwebtoken')



    const jwtMiddleware=(req,res,next)=>{

        try{
//   console.log(req.headers.authorization.split(" ")[1]);
  const token=req.headers.authorization.split(" ")[1]
  try{
    const user=jwt.verify(token,process.env.SECRETKEY)
  console.log(user);
  req.payload=user.userId
    next()

  }
  catch(err){
    console.log(err);
    res.status(401).json(err)
    
  }
  
    
}
catch(err){
    console.log(err);
    res.status(406).json(err)
    
}


}
 



module.exports=jwtMiddleware   


