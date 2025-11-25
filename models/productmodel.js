const mongoose=require('mongoose')

const produtSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true

    },
    price:{
        type:Number,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    imgurl:{
        type:String,
        required:true
    }

})


const productmodel=mongoose.model('productmodel',produtSchema)
module.exports=productmodel