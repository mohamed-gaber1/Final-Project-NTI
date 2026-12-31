
const yup = require("yup");

const registerValidation = yup.object({
    name: yup.string()
        .required("Name is required")
        .min(3, "Name must be at least 3 characters")
        .max(30, "Name must not exceed 30 characters"),

    email: yup.string()
        .required("Email is required")
        .email("Invalid email")
        .lowercase()
        .trim(),

    password: yup.string()
        .required("Password is required")
        .min(6, "Password must be at least 6 characters")
});

const loginValidation = yup.object({
    email: yup.string()
        .required("Email is required")
        .email("Invalid email")
        .lowercase()
        .trim(),

    password: yup.string()
        .required("Password is required")
});
const verifyOTPValidation = yup.object({
    email: yup.string()
        .required("Email is required")
        .email("Invalid email")
        .lowercase()
        .trim(),

    otp: yup.string()
        .required("OTP is required")
        .matches(/^\d{6}$/, "OTP must be exactly 6 digits")
});
const resendOTPValidation = yup.object({
    email: yup.string().required().email().lowercase().trim()
});

const forgotPasswordValidation = yup.object({
    email: yup.string().required().email().lowercase().trim()
});

const resetPasswordValidation = yup.object({
    email: yup.string().required().email().lowercase().trim(),
    otp: yup.string().required().matches(/^\d{6}$/),
    newPassword: yup.string().required().min(6)
});

module.exports = {
    registerValidation,
    loginValidation,
    verifyOTPValidation,
    resendOTPValidation,
    forgotPasswordValidation,
    resetPasswordValidation
};
