const ApiFeatures = require("../../Utils/Api Features");
const AppError = require("../../Utils/AppError");
const Products = require("./products.model");
const slugify = require("slugify");
const { cloudinary } = require("../../config/cloudinary");

const escapeRegex = (text) => String(text).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

class ProductService{
    static async getAllProducts(queryStr){ 
        const features=new ApiFeatures(Products.find(),queryStr).filter().sort().fields().search().pagination()
        const products = await features.query;
        const productsCount = await Products.countDocuments({isDeleted:false,...features.filterQuery,...features.searchQuery})
        return {products,productsCount};
    }              
    static async getDeletedProducts(){ 
        const products = await Products.find({isDeleted:true});
        return products;
    }              
    static async getStates(){ 
        const states = await Products.aggregate([
            {$match:{isDeleted:false}},
            {$sort:{price:-1}},
            {$group:{
                _id:"$category",
                productsCount:{$sum:1},
                minPrice:{$min :"$price"},
                maxPrice:{$max :"$price"},
                avgPrice:{$avg :"$price"},
                mostExpensiveProduct:{$first:"$$ROOT"}
            }},
            {$project:{_id:0,category:"$_id",productsCount:1,minPrice:1,maxPrice:1,avgPrice:1,mostExpensiveProduct:1}}
        ])
        return states;
    }

    static async getOneProduct(id){ 
        const product = await Products.findById(id);
        if(!product)
            throw new AppError(400,`No product found with this id ${id}`);
        return product;
    }  

    static async isTitleTaken(title, excludeId = null) {
        const filter = { title: { $regex: `^${escapeRegex(title)}$`, $options: "i" } };

        if (excludeId) {
            filter._id = { $ne: excludeId };
        }

        const product = await Products.findOne(filter);
        return Boolean(product);
    }
    
    static async createProduct(body){ 
        const product = await Products.create(body);
        product.isDeleted=undefined
        return product;
    }

    static async updateProduct(id,body,newImages=null){
        const oldProduct = await Products.findById(id);
        if (!oldProduct) {
            throw new AppError(404, "Product not found");
        }

        if (body.title) {
            body.slug = slugify(body.title, {lower: true,strict: true});
        }
        if (newImages && newImages.length > 0) {
            body.images = newImages;
        }
        const product = await Products.findByIdAndUpdate(id,body,{new:true,runValidators:true});//returnDocument -->after
        if(!product){
            throw new AppError(404,"Product not found")
        }
        if (newImages && newImages.length > 0) {
            for (const image of oldProduct.images) {
                try {
                    await cloudinary.uploader.destroy(image.public_id);
                } catch (error) {
                    console.log("Failed to delete old image:", error.message);
                }
            }
        }
        return product;
    }

    static async softDeleteProduct(id) {
        const product = await Products.findByIdAndUpdate(id,{isDeleted: true,deletedAt: new Date()},{new: true,runValidators: true}).select("+isDeleted");

        if (!product) {
            throw new AppError(404, "Product not found");
        }

        return product;
    }
    
    static async deleteProduct(id){
        
        const product = await Products.findById(id);

        if (!product) {
            throw new AppError(404, "Product not found");
        }
        await Products.findByIdAndDelete(id);

        for (const image of product.images) {
            try {
                await cloudinary.uploader.destroy(image.public_id);
            } catch (error) {
                console.log("Failed to delete image:", error.message);
            }
        }

        return product;
}
    
}

module.exports=ProductService;