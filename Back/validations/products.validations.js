const yup = require("yup");

const addProduct = yup.object({
    title: yup
        .string()
        .required("name is required")
        .min(3, "name must be 3 char or more")
        .max(50, "name must be below 50 char"),

    price: yup
        .number()
        .required("price is required")
        .positive("price must be integer"),

    category: yup
        .string()
        .required("category is required")
        .oneOf(
            ["Sportes","Colses","Electronics"],
            'category must be one of this values "Sportes","Colses","Electronics"',
        ),

    stock: yup
        .number()
        .required("stock is required")
        .min(0, "stock cannot be negative"),

    description: yup
        .string()
        .required("description is required")
        .min(10, "description must be 10 char or more"),
});

const editProduct = yup.object({
    title: yup
        .string()
        .min(3, "name must be 3 char or more")
        .max(50, "name must be below 50 char"),

    price: yup
        .number()
        .positive("price must be integer"),

    category: yup
        .string()
        .oneOf(
            ["Sportes","Colses","Electronics"],
            'category must be one of this values "Sportes","Colses","Electronics"',
        ),

    stock: yup
        .number()
        .min(0, "stock cannot be negative"),

    description: yup
        .string()
        .min(10, "description must be 10 char or more"),
});

module.exports={addProduct,editProduct};