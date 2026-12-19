const AppError = require("../Utils/AppError")

const validate = schema => async (req,res,next) => {
    try {
        const validData = await schema.validate(req.body,{
            abortEarly : false ,
            stripUnknown : true
        })
        req.body = validData
        next()
    } catch (error) {
        next(new AppError(400,error?.errors.join(", ")))
    }
}
module.exports={validate}