require("dotenv").config()
const express= require("express")
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const rateLimiter=require("express-rate-limit")
const app=express()
app.set("query parser","extended")
app.use(
    cors({
        origin: "*",
    })
);
app.use(helmet())
app.use(rateLimiter({
    windowMs: 15*60*1000,
    limit: 100,
    message: {
        status: "fail",
        message: "Too many requests , please try again later"
    }
}))

const globalError= require("./middlewares/globalError")
const productsRouter=require("./src/products/products.route")
const authRoute=require("./src/auth/auth.route")
const usersRoute=require("./src/users/users.route")

app.use(express.json({limit:"10kb"}));
app.use(morgan("dev"))
app.use("/products",productsRouter) 
app.use("/auth", authRoute);
app.use("/users", usersRoute);

app.use((req, res) => {
    res.status(404).json({
        status: 'fail',
        message: 'Route not found'
    });
});

app.use(globalError)

module.exports=app;