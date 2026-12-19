const router = require("express").Router();

const { upload } = require("../../config/cloudinary");
const { validate } = require("../../middlewares/validate");
const { authentication } = require("../../middlewares/auth");
const { authorization } = require("../../middlewares/authorization");
const { editUser } = require("../../validations/users.validation");

const {
    getAllUsers,
    getMe,
    getUserById,
    updateUser,
    softDeleteUser,
    hardDeleteUser
} = require("./users.controller");


router.get("/",authentication,authorization("admin"), getAllUsers);

// Must stay above "/:id", otherwise "me" is treated as an id
router.get("/me",authentication, getMe);

router.get("/:id",authentication,authorization("admin"), getUserById);

router.patch(
    "/:id",authentication,
    upload("users").single("image"),
    validate(editUser),
    updateUser
);

router.patch("/:id/soft-delete",authentication,authorization("admin"), softDeleteUser);

router.delete("/:id/hard-delete",authentication,authorization("admin"), hardDeleteUser);

module.exports = router;