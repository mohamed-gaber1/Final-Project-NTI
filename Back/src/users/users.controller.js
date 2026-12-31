const UserService = require("./users.service");

const {
    uploadBufferToCloudinary,
    cloudinary
} = require("../../config/cloudinary");

// Read the logged in user's id from whatever the auth middleware attached
const getAuthId = (req) =>
    req.user?.id ?? req.user?._id ?? req.user?.userId;

const getAllUsers = async (req, res, next) => {
    try {
        const users = await UserService.getAllUsers();

        res.status(200).json({
            status: "success",
            results: users.length,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

// Current user's profile
const getMe = async (req, res, next) => {
    try {
        const id = getAuthId(req);

        if (!id) {
            return res.status(401).json({
                status: "fail",
                message: "Not authenticated"
            });
        }

        const user = await UserService.getUserById(id);

        res.status(200).json({
            status: "success",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

const getUserById = async (req, res, next) => {
    try {
        const user = await UserService.getUserById(req.params.id);

        res.status(200).json({
            status: "success",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// Update User
const updateUser = async (req, res, next) => {
    let uploadedImage = null;

    try {
        // Only the account owner or an admin can update a user
        const isAdmin = req.user?.role === "admin";
        const isOwner = String(getAuthId(req)) === String(req.params.id);

        if (!isAdmin && !isOwner) {
            return res.status(403).json({
                status: "fail",
                message: "You are not allowed to update this user"
            });
        }

        // Regular users cannot change their own role
        if (!isAdmin && req.body) {
            delete req.body.role;
        }

        // Email can't be changed after registration
        if (req.body) {
            delete req.body.email;
        }

        if (req.file) {
            const result = await uploadBufferToCloudinary(
                req.file.buffer,
                "users"
            );

            uploadedImage = {
                url: result.secure_url,
                public_id: result.public_id
            };
        }

        const user = await UserService.updateUser(
            req.params.id,
            req.body,
            uploadedImage
        );

        res.status(200).json({
            status: "success",
            data: user
        });

    } catch (error) {
        if (uploadedImage) {
            try {
                await cloudinary.uploader.destroy(
                    uploadedImage.public_id
                );
            } catch (deleteError) {
                console.log(deleteError.message);
            }
        }

        next(error);
    }
};

const softDeleteUser = async (req, res, next) => {
    try {
        const user = await UserService.softDeleteUser(req.params.id);

        res.status(200).json({
            status: "success",
            message: "User soft deleted successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

const hardDeleteUser = async (req, res, next) => {
    try {
        const user = await UserService.hardDeleteUser(req.params.id);

        res.status(200).json({
            status: "success",
            message: "User permanently deleted successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllUsers,
    getMe,
    getUserById,
    updateUser,
    softDeleteUser,
    hardDeleteUser
};