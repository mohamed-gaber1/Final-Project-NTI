const AppError = require("../Utils/AppError");

const globalError=(err,req,res,next)=>{
    let error=err;
    if(error.kind=="ObjectId"){
        error=new AppError(400,`It's not valid mongo id`)
    }
    if(error.code==11000){
        error=new AppError(409,`It's duplicated key`)
    }
    if(error.name==="ValidationError"){
        const message=Object.values(error.errors).map(err=> err.message).join(", ")
        error =new AppError(400,message)
    }
    res.status(error.status || 500).json({
        status: 'error',
        message: error.message || `something want wrong`
    })
}

module.exports=globalError