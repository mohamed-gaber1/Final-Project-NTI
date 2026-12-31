
const router = require("express").Router();

const { upload } = require("../../config/cloudinary");
const { validate } = require("../../middlewares/validate");

const {
    register,
    login,
    verifyOTP,
    resendOTP,
    forgotPassword,
    resetPassword
} = require("./auth.controller");

const {
    registerValidation,
    loginValidation,
    verifyOTPValidation,
    resendOTPValidation,
    forgotPasswordValidation,
    resetPasswordValidation
} = require("../../validations/auth.validation");

router.post(
    "/register",
    upload("users").single("image"),
    validate(registerValidation),
    register
);

router.post(
    "/login",
    validate(loginValidation),
    login
);

router.post(
    "/verify-otp",
    validate(verifyOTPValidation),
    verifyOTP
);

router.post(
    "/resend-otp",
    validate(resendOTPValidation),
    resendOTP
);

router.post(
    "/forgot-password",
    validate(forgotPasswordValidation),
    forgotPassword
);

router.post(
    "/reset-password",
    validate(resetPasswordValidation),
    resetPassword
);

module.exports = router;
