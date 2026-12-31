
const AuthService = require("./auth.service");
const jwt = require("jsonwebtoken");

const {
    uploadBufferToCloudinary,
    cloudinary
} = require("../../config/cloudinary");

const {
    sendOTPEmail,
    sendResetPasswordEmail
} = require("../../config/mailer");

const register = async (req, res, next) => {
    let uploadedImage = null;
    let registeredUser = null;
    
console.log("BODY:", req.body);
console.log("PHONE:", req.body.phone);

    try {
        let image = null;

        if (req.file) {
            const result = await uploadBufferToCloudinary(
                req.file.buffer,
                "users"
            );

            uploadedImage = {
                url: result.secure_url,
                public_id: result.public_id
            };

            image = uploadedImage;
        }

        const { user, otp } = await AuthService.registerUser(
            req.body,
            image
        );

        registeredUser = user;

        await sendOTPEmail(user.email, otp);

        res.status(201).json({
            status: "success",
            message: "Registration successful. Please check your email for the OTP.",
            data: { user }
        });

    } catch (error) {
        if (uploadedImage && !registeredUser) {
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

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await AuthService.loginUser(email, password);

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({
            status: "success",
            token,
            data: { user }
        });

    } catch (error) {
        next(error);
    }
};

const verifyOTP = async (req, res, next) => {
    try {
        const { email, otp } = req.body;

        const user = await AuthService.verifyOTP(email, otp);

        res.status(200).json({
            status: "success",
            message: "Email verified successfully",
            data: { user }
        });

    } catch (error) {
        next(error);
    }
};

const resendOTP = async (req, res, next) => {
    try {
        const { email } = req.body;

        const { user, otp } = await AuthService.resendOTP(email);

        await sendOTPEmail(user.email, otp);

        res.status(200).json({
            status: "success",
            message: "A new OTP has been sent to your email"
        });

    } catch (error) {
        next(error);
    }
};

const forgotPassword = async (req, res, next) => {
    try {
        const { email } = req.body;

        const { user, otp } = await AuthService.forgotPassword(email);

        await sendResetPasswordEmail(user.email, otp);

        res.status(200).json({
            status: "success",
            message: "Password reset OTP has been sent to your email"
        });

    } catch (error) {
        next(error);
    }
};

const resetPassword = async (req, res, next) => {
    try {
        const { email, otp, newPassword } = req.body;

        const user = await AuthService.resetPassword(
            email,
            otp,
            newPassword
        );

        res.status(200).json({
            status: "success",
            message: "Password has been reset successfully",
            data: { user }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login,
    verifyOTP,
    resendOTP,
    forgotPassword,
    resetPassword
};
