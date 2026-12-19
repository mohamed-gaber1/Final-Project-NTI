
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendOTPEmail = async (email, otp) => {
    await transporter.sendMail({
        from: `"E-Commerce" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Verify Your Email - E-Commerce",

        text: `Your verification code is ${otp}. It expires in 10 minutes.`,

        html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Email Verification</title>
        </head>

        <body style="
            margin: 0;
            padding: 0;
            background-color: #f1f5f9;
            font-family: Arial, Helvetica, sans-serif;
        ">

            <table width="100%" cellpadding="0" cellspacing="0"
                style="background-color: #f1f5f9; padding: 30px 10px;">

                <tr>
                    <td align="center">

                        <table width="100%" cellpadding="0" cellspacing="0"
                            style="
                                max-width: 500px;
                                background-color: #ffffff;
                                border-radius: 12px;
                                overflow: hidden;
                            ">

                            <!-- Header -->
                            <tr>
                                <td align="center"
                                    style="
                                        background-color: #172554;
                                        padding: 30px 20px;
                                        color: #ffffff;
                                    ">

                                    <h1 style="
                                        margin: 0;
                                        font-size: 26px;
                                    ">
                                        E-Commerce
                                    </h1>

                                    <p style="
                                        margin: 8px 0 0;
                                        color: #cbd5e1;
                                        font-size: 12px;
                                        letter-spacing: 2px;
                                    ">
                                        WELCOME TO OUR STORE
                                    </p>

                                </td>
                            </tr>

                            <!-- Content -->
                            <tr>
                                <td align="center"
                                    style="padding: 35px 25px;">

                                    <h2 style="
                                        color: #172554;
                                        margin: 0 0 15px;
                                        font-size: 24px;
                                    ">
                                        Verify Your Email
                                    </h2>

                                    <p style="
                                        color: #475569;
                                        font-size: 15px;
                                        line-height: 1.7;
                                        margin-bottom: 25px;
                                    ">
                                        Thanks for creating an account!
                                        Please use the verification code
                                        below to activate your account.
                                    </p>

                                    <!-- OTP Box -->
                                    <table width="100%" cellpadding="0"
                                        cellspacing="0"
                                        style="
                                            background-color: #eff6ff;
                                            border-radius: 10px;
                                        ">

                                        <tr>
                                            <td align="center"
                                                style="padding: 25px 10px;">

                                                <p style="
                                                    color: #475569;
                                                    font-size: 12px;
                                                    letter-spacing: 1px;
                                                    margin: 0 0 12px;
                                                ">
                                                    YOUR VERIFICATION CODE
                                                </p>

                                                <h1 style="
                                                    color: #1d4ed8;
                                                    font-size: 36px;
                                                    letter-spacing: 8px;
                                                    margin: 0;
                                                ">
                                                    ${otp}
                                                </h1>

                                                <p style="
                                                    color: #64748b;
                                                    font-size: 13px;
                                                    margin: 15px 0 0;
                                                ">
                                                    This code expires in 10 minutes.
                                                </p>

                                            </td>
                                        </tr>
                                    </table>

                                    <p style="
                                        color: #64748b;
                                        font-size: 13px;
                                        line-height: 1.6;
                                        margin-top: 25px;
                                    ">
                                        If you didn't create this account,
                                        you can safely ignore this email.
                                    </p>

                                </td>
                            </tr>

                            <!-- Footer -->
                            <tr>
                                <td align="center"
                                    style="
                                        background-color: #f8fafc;
                                        padding: 20px;
                                        color: #94a3b8;
                                        font-size: 12px;
                                    ">

                                    © 2026 E-Commerce. All rights reserved.

                                </td>
                            </tr>

                        </table>

                    </td>
                </tr>
            </table>

        </body>
        </html>
        `
    });
};


const sendResetPasswordEmail = async (email, otp) => {
    await transporter.sendMail({
        from: `"E-Commerce" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Reset Your Password - E-Commerce",

        text: `Your password reset code is ${otp}. It expires in 10 minutes.`,

        html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Reset Password</title>
        </head>

        <body style="
            margin: 0;
            padding: 0;
            background-color: #f1f5f9;
            font-family: Arial, Helvetica, sans-serif;
        ">

            <table width="100%" cellpadding="0" cellspacing="0"
                style="background-color: #f1f5f9; padding: 30px 10px;">

                <tr>
                    <td align="center">

                        <table width="100%" cellpadding="0" cellspacing="0"
                            style="
                                max-width: 500px;
                                background-color: #ffffff;
                                border-radius: 12px;
                                overflow: hidden;
                            ">

                            <tr>
                                <td align="center"
                                    style="
                                        background-color: #172554;
                                        padding: 30px 20px;
                                        color: #ffffff;
                                    ">

                                    <h1 style="margin: 0; font-size: 26px;">
                                        E-Commerce
                                    </h1>

                                    <p style="
                                        color: #cbd5e1;
                                        font-size: 12px;
                                        letter-spacing: 2px;
                                    ">
                                        PASSWORD RECOVERY
                                    </p>

                                </td>
                            </tr>

                            <tr>
                                <td align="center" style="padding: 35px 25px;">

                                    <h2 style="color: #172554;">
                                        Reset Your Password
                                    </h2>

                                    <p style="
                                        color: #475569;
                                        font-size: 15px;
                                        line-height: 1.7;
                                    ">
                                        We received a request to reset your
                                        password. Use the code below to
                                        continue.
                                    </p>

                                    <table width="100%" cellpadding="0"
                                        cellspacing="0"
                                        style="
                                            background-color: #eff6ff;
                                            border-radius: 10px;
                                        ">

                                        <tr>
                                            <td align="center"
                                                style="padding: 25px 10px;">

                                                <p style="
                                                    color: #475569;
                                                    font-size: 12px;
                                                    letter-spacing: 1px;
                                                ">
                                                    PASSWORD RESET CODE
                                                </p>

                                                <h1 style="
                                                    color: #1d4ed8;
                                                    font-size: 36px;
                                                    letter-spacing: 8px;
                                                    margin: 10px 0;
                                                ">
                                                    ${otp}
                                                </h1>

                                                <p style="
                                                    color: #64748b;
                                                    font-size: 13px;
                                                ">
                                                    This code expires in 10 minutes.
                                                </p>

                                            </td>
                                        </tr>

                                    </table>

                                    <p style="
                                        color: #64748b;
                                        font-size: 13px;
                                        line-height: 1.6;
                                        margin-top: 25px;
                                    ">
                                        If you didn't request a password reset,
                                        please ignore this email and keep
                                        your account secure.
                                    </p>

                                </td>
                            </tr>

                            <tr>
                                <td align="center"
                                    style="
                                        background-color: #f8fafc;
                                        padding: 20px;
                                        color: #94a3b8;
                                        font-size: 12px;
                                    ">
                                    © 2026 E-Commerce. All rights reserved.
                                </td>
                            </tr>

                        </table>

                    </td>
                </tr>

            </table>

        </body>
        </html>
        `
    });
};

module.exports = { sendOTPEmail,sendResetPasswordEmail };
