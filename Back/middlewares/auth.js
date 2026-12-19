
const jwt = require("jsonwebtoken");
const Users = require("../src/users/users.model");
const AppError = require("../Utils/AppError");

const authentication = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return next(new AppError(401, "Please login first"));
        }

        const token = authHeader.split(" ")[1];

        let decoded;

        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            return next(new AppError(401, "Invalid or expired token"));
        }

        const user = await Users.findById(decoded.id);

        if (!user) {
            return next(new AppError(401, "User no longer exists"));
        }

        req.user = user;

        next();

    } catch (error) {
        next(error);
    }
};

module.exports = { authentication  };
