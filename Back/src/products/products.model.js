const mongoose =require("mongoose")
const slugify = require("slugify");

const productSchema= new mongoose.Schema({
    title:{
        type:String,
        required:[true,"title is required"],
        minLength:3,
        unique:true,
        trim:true,
    },
    price:{
        type:Number,
        min:1,
        required:[true,"Price is required"],
    },
    stock: {
        type: Number,
        required:[true,"stock is required"],
        min: 0
    },
    slug:{
        type:String
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },

    ratingCount: {
        type: Number,
        default: 0,
        min: 0
    },

    category: {
        type:String,
        enum:["Sportes","Colses","Electronics"],
        required: true
    },

    images: [
        {
            url: {
                type: String,
                required: true
            },
            public_id: {
                type: String,
                required: true
            }
        }
    ],
    description:{
        type:String,
        minLength:[10,"description must be 10 char or more"]
    },
    isDeleted:{
        type:Boolean,
        default:0,
        select:false
    },
    deletedAt:{
        type:Date
    }

}, {
    timestamps: true,
    versionKey:false
});

productSchema.pre(/^find/,function(){
    const filter =this.getFilter()
    if(filter.isDeleted===undefined)
        filter.isDeleted=false;
})

productSchema.pre("save",function(){
    const title =this.isModified()
    if(title)
        this.slug = slugify(this.title,{lower:true})
})

// 
// productSchema.pre("findOneAndUpdate",function(){
//     const update =this.getUpdate()
//     const title = update?.name ?? update?.$set?.title
//     if(title){
//         this.set({slug:slugify(title,{lower:true})})
//     }
// })

const Products = mongoose.model("Product",productSchema);

module.exports=Products