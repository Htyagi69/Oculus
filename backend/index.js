const express=require('express')
const cloudinary=require('cloudinary').v2
const fileUpload=require('express-fileupload')
const app=express();
const cors=require('cors');
const { message } = require('statuses');
const dotenv=require('dotenv').config()
const mongoose=require('mongoose')
const  Data=require('./models/data')

app.use(cors({
    origin:"*",
}))

app.use(express.json())
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: '/tmp/',
}))


cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET_KEY
});

mongoose.connect('mongodb://127.0.0.1:27017/media')
.then(()=>console.log("MongoDB connected Successfully"))
.catch(err=>console.error("❌ MongoDB connection error:", err))

app.get('/',(req,res)=>{
    res.json({message:"Hello from server"});
})
app.get('/images',async(req,res)=>{
    const images=await Data.find();
    res.status(200).send(images)
})
app.get('/videos',async(req,res)=>{
    const videos=await Data.find();
    res.status(200).send(videos)
})
app.get('/audio',async(req,res)=>{
    const Audio=await Data.find();
    res.status(200).send(Audio)
})
app.get('/document',async(req,res)=>{
    const document=await Data.find();
    res.status(200).send(document)
})
app.post('/upload',async(req,res)=>{
    try{
    if(!req.files || !req.files.images){
        return res.status(400).json({err:'No file uploaded'});
    }
    // console.log("Images",images);
    
    const images=Array.isArray(req.files.images)?req.files.images:[req.files.images];
    const results=[];
     
        for(const image of images){
             const result= await cloudinary.uploader.upload(image.tempFilePath,{
                folder:'/oculus',
                resource_type:'auto',
             })
             results.push({
                url:result.secure_url,
                publicId:result.public_id,
                type:result.resource_type
             })
            //  console.log("result:",results);
        }
        const data=await Data.create(results);
        console.log(results);
        
        // res.json({message:"uploaded successfully ✅"})
        return res.status(200).json({
            message:"upladed Successfully",
            links:results,
        })
        
    }catch (error) {
        console.error("Upload error:", error);
        return res.status(500).json({ 
            error: error.message || 'Upload failed' 
        });
    }
})

app.listen(2000,()=>console.log(`SERVER is running at http://localhost:2000`))