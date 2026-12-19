const mongoose=require("mongoose");
mongoose.set("sanitizeFilter",true)

const connectDB= async()=>{
    try{
        const con=await mongoose.connect(process.env.MONGO_URL)
        console.log(`Database is connected successfully at ${con.connection.name}`);
        
    }catch(err){
        console.log(`Database Error ${err}`)
    }
}
module.exports=connectDB