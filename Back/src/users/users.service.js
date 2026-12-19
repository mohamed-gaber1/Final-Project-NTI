
const Users = require("./users.model");
const AppError = require("../../Utils/AppError");
const { cloudinary } = require("../../config/cloudinary");

class UserService {

    static async getAllUsers() {
        const users = await Users.find();
        return users;
    }

    static async getUserById(id) {
        const user = await Users.findById(id);

        if (!user) {
            throw new AppError(404, "User not found");
        }

        return user;
    }

    static async updateUser(id, body, newImage = null) {
        const oldUser = await Users.findById(id);

        if (!oldUser) {
            throw new AppError(404, "User not found");
        }

        const updateData = { ...body };

        if (newImage) {
            updateData.image = newImage;
        }

        const user = await Users.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (newImage && oldUser.image?.public_id) {
            try {
                await cloudinary.uploader.destroy(
                    oldUser.image.public_id
                );
            } catch (error) {
                console.log("Failed to delete old image:", error.message);
            }
        }

        return user;
    }

    static async softDeleteUser(id) {
        const user = await Users.findByIdAndUpdate(
            id,
            { isDeleted: true },
            { new: true }
        );

        if (!user) {
            throw new AppError(404, "User not found");
        }

        return user;
    }

    static async hardDeleteUser(id) {
        const user = await Users.findById(id);

        if (!user) {
            throw new AppError(404, "User not found");
        }

        await Users.findByIdAndDelete(id);

        if (user.image?.public_id) {
            try {
                await cloudinary.uploader.destroy(
                    user.image.public_id
                );
            } catch (error) {
                console.log("Failed to delete user image:", error.message);
            }
        }

        return user;
    }
}

module.exports = UserService;
