
const Users = require("../users/users.model");
const AppError = require("../../Utils/AppError");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const { customAlphabet } = require("nanoid");

const generateOTP = customAlphabet("0123456789", 6);

class AuthService {

    static async registerUser(body, image = null) {
        const hashedPassword = await bcrypt.hash(body.password, 10);

        const userData = {
            ...body,
            password: hashedPassword
        };

        if (image) {
            userData.image = image;
        }

        const user = await Users.create(userData);

        const otp = user.createEmailVerificationOTP();

        await user.save();

        return { user, otp };
    }

    static async loginUser(email, password) {
        const user = await Users.findOne({ email }).select("+password");

        if (!user) {
            throw new AppError(401, "Invalid email or password");
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            throw new AppError(401, "Invalid email or password");
        }

        return user;
    }

    static async verifyOTP(email, otp) {
        const user = await Users.findOne({ email })
            .select("+confirmOTP +confirmOTPExpired");

        if (!user) {
            throw new AppError(404, "User not found");
        }

        if (user.isConfirmed) {
            throw new AppError(400, "Email is already verified");
        }

        if (!user.confirmOTP || !user.confirmOTPExpired) {
            throw new AppError(400, "OTP not found. Please request a new OTP");
        }

        if (user.confirmOTPExpired < Date.now()) {
            throw new AppError(400, "OTP has expired");
        }

        const hashedOTP = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        if (hashedOTP !== user.confirmOTP) {
            throw new AppError(400, "Invalid OTP");
        }

        user.isConfirmed = true;
        user.confirmOTP = undefined;
        user.confirmOTPExpired = undefined;

        await user.save();

        return user;
    }

    static async resendOTP(email) {
        const user = await Users.findOne({ email });

        if (!user) {
            throw new AppError(404, "User not found");
        }

        if (user.isConfirmed) {
            throw new AppError(400, "Email is already verified");
        }

        const otp = user.createEmailVerificationOTP();

        await user.save();

        return { user, otp };
    }

    static async forgotPassword(email) {
        const user = await Users.findOne({ email });

        if (!user) {
            throw new AppError(404, "User not found");
        }

        if (!user.isConfirmed) {
            throw new AppError(400, "Please verify your email first");
        }

        const otp = generateOTP();

        user.resetToken = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        user.resetTokenExpired = Date.now() + 10 * 60 * 1000;

        await user.save();

        return { user, otp };
    }

    static async resetPassword(email, otp, newPassword) {
        const user = await Users.findOne({ email })
            .select("+resetToken +resetTokenExpired");

        if (!user) {
            throw new AppError(404, "User not found");
        }

        if (!user.resetToken || !user.resetTokenExpired) {
            throw new AppError(400, "Reset OTP not found. Request a new one");
        }

        if (user.resetTokenExpired < Date.now()) {
            throw new AppError(400, "Reset OTP has expired");
        }

        const hashedOTP = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        if (hashedOTP !== user.resetToken) {
            throw new AppError(400, "Invalid OTP");
        }

        user.password = await bcrypt.hash(newPassword, 10);

        user.resetToken = undefined;
        user.resetTokenExpired = undefined;

        await user.save();

        return user;
    }
}

module.exports = AuthService;
