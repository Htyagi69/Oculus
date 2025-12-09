const mongoose=require('mongoose')

const dataSchema=new mongoose.Schema({
    url:{
       type:String,
       required:true,
    },
    publicId:{
        type:String,
        required:true,
        
    },
    type:{
        type:String,
        required:true,
    }
}) 

module.exports=mongoose.model("Data",dataSchema)