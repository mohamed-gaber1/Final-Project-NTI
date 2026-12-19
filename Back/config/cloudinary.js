
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const AppError = require("../Utils/AppError");
const { Readable } = require("stream");

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadBufferToCloudinary = (buffer, folder) => {
    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: `E-commerce/${folder}`,
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        Readable.from(buffer).pipe(stream);
    });
};

const upload = (folder) => {
    return multer({
        storage: multer.memoryStorage(),

        limits: {
            fileSize: 5 * 1024 * 1024,
            files: 5
        },

        fileFilter: (req, file, cb) => {
            const allowedFormats = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ];

            if (allowedFormats.includes(file.mimetype)) {
                cb(null, true);
            } else {
                cb(new AppError(400, "Only JPG, PNG and WEBP images are allowed"));
            }
        }
    });
};

module.exports = { upload, cloudinary,uploadBufferToCloudinary };
