const ProductService = require("./products.service")
const { uploadBufferToCloudinary ,cloudinary} = require("../../config/cloudinary");
const AppError = require("../../Utils/AppError");

const getAllProducts = async(req,res,next)=>{
    try{        
        const {products,productsCount} = await ProductService.getAllProducts(req.query)
        res.status(200).json({
            status: 'success',
            productsCount,
            results:products.length,
            Data: products
        });
    }catch(err){
        next(err);
    }
}
const getDeletedProducts = async(req,res,next)=>{
    try{
        const products = await ProductService.getDeletedProducts()
        res.status(200).json({
            status: 'success',
            productsCount:products.length,
            Data: products
        });
    }catch(err){
        next(err);
    }
}
const getStates = async(req,res,next)=>{
    try{
        const states = await ProductService.getStates()
        res.status(200).json({
            status: 'success',
            Data: states
        });
    }catch(err){
        next(err);
    }
}
const getOneProduct = async(req,res)=>{
    const product = await ProductService.getOneProduct(req.params.id)
    res.status(200).json({
        status: 'success',
        Data: product
    });
}
const createProduct = async (req, res,next) => {
    try {
        const isDuplicate = await ProductService.isTitleTaken(req.body.title);
        if(isDuplicate ){
            throw new AppError(409,"product already exists")
        }

        const files = req.files || [];
        const images = [];

        for (const file of files) {
            const result = await uploadBufferToCloudinary(
                file.buffer,
                "products"
            );

            images.push({
                url: result.secure_url,
                public_id: result.public_id
            });
        }

        const product = await ProductService.createProduct({...req.body,images});
        res.status(201).json({
            status: "success",
            data: product
        });

    } catch (err) {
        next(err);
    }
};

const updateProduct = async (req, res, next) => {
    const files = req.files || [];
    const uploadedImages = [];
    try {
        if (req.body.title) {
            const isDuplicate = await ProductService.isTitleTaken(req.body.title, req.params.id);
            if (isDuplicate) {
                throw new AppError(409, "product already exists")
            }
        }

        for (const file of files) {
            const result = await uploadBufferToCloudinary(
                file.buffer,
                "products"
            );

            uploadedImages.push({
                url: result.secure_url,
                public_id: result.public_id
            });
        }

        const product = await ProductService.updateProduct(req.params.id,req.body, uploadedImages.length ? uploadedImages : null);
        res.status(200).json({
            status: "success",
            data: product
        });

    } catch (err) {
        for (const image of uploadedImages) {
            await cloudinary.uploader.destroy(image.public_id);
        }
        next(err);
    }
};

const softDeleteProduct  = async (req, res, next) => {
    try {
        const product = await ProductService.softDeleteProduct (req.params.id);
        res.status(200).json({
            status: "success",
            message: "Product soft deleted successfully",
            data: product
        });
    } catch (err) {
        next(err);
    }
};
const deleteProduct = async (req, res, next) => {
    try {
        await ProductService.deleteProduct(req.params.id);

        res.status(200).json({
            status: "success",
            message: "Product is deleted"
        });

    } catch (err) {
        next(err);
    }
};

module.exports={
    getAllProducts,
    getDeletedProducts,
    getStates,
    getOneProduct,
    createProduct,
    updateProduct,
    softDeleteProduct,
    deleteProduct
}