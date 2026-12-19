const { addProduct, editProduct } = require("../../validations/products.validations");
const { getAllProducts,getDeletedProducts,getStates,getOneProduct,createProduct,updateProduct,softDeleteProduct,deleteProduct} = require("./products.controller");
const { validate } = require("../../middlewares/validate");
const { upload } = require("../../config/cloudinary");
const { authentication } = require("../../middlewares/auth");
const { authorization } = require("../../middlewares/authorization");

const router =require ("express").Router()

router.route("/").get(getAllProducts).post(authentication,authorization("admin"),upload("products").array("images", 5), validate(addProduct), createProduct);
router.route("/deleted").get(authentication,authorization("admin"),getDeletedProducts)
router.route("/states").get(authentication,authorization("admin"),getStates)
router.route("/:id").get(getOneProduct).patch(authentication,authorization("admin"),upload("products").array("images", 5),validate(editProduct), updateProduct).delete(authentication,authorization("admin"),deleteProduct);
router.patch("/:id/soft-delete",authentication,authorization("admin"), softDeleteProduct);

module.exports=router