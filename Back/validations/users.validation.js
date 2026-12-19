
const yup = require("yup");

const editUser = yup.object({
    name: yup.string()
        .min(3, "Name must be at least 3 characters")
        .max(30, "Name must not exceed 30 characters"),

    email: yup.string()
        .email("Invalid email")
        .lowercase()
        .trim()
});

module.exports = {
    editUser
};
