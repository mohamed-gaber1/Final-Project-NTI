
const mongoose = require("mongoose");
const slugify = require("slugify");
const { customAlphabet } = require("nanoid");
const crypto = require("crypto");

const generateOTP = customAlphabet("0123456789", 6);

const usersSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        minLength: 3,
        maxLength: 30
    },

    slug: {
        type: String,
        lowercase: true
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        minLength: 6,
        select: false
    },

    image: {
        url: {
            type: String
        },
        public_id: {
            type: String
        }
    },

    isDeleted: {
        type: Boolean,
        default: false,
        select: false
    },

    confirmOTP: {
        type: String,
        select: false
    },

    confirmOTPExpired: {
        type: Date,
        select: false
    },

    isConfirmed: {
        type: Boolean,
        default: false
    },

    resetToken: {
        type: String,
        select: false
    },

    resetTokenExpired: {
        type: Date,
        select: false
    },

}, {
    timestamps: true,
    versionKey: false,

    toJSON: {
        transform: (doc, ret) => {
            delete ret.isDeleted;
            delete ret.password;
            delete ret.confirmOTP;
            delete ret.confirmOTPExpired;
            delete ret.resetToken;
            delete ret.resetTokenExpired;

            return ret;
        }
    }
});

usersSchema.methods.createEmailVerificationOTP = function () {

    const otp = generateOTP();

    this.confirmOTP = crypto
        .createHash("sha256")
        .update(otp)
        .digest("hex");

    this.confirmOTPExpired = Date.now() + 10 * 60 * 1000;

    return otp;
};

usersSchema.pre(/^find/, function () {
    const filter = this.getFilter();

    if (filter.isDeleted === undefined) {
        filter.isDeleted = false;
    }
});

usersSchema.pre("save", function () {
    const name = this.isModified("name");

    if (name) {
        this.slug = slugify(this.name, { lower: true });
    }
});

usersSchema.pre("findOneAndUpdate", function () {
    const update = this.getUpdate();

    const name = update?.name ?? update?.$set?.name;

    if (name) {
        this.set({
            slug: slugify(name, { lower: true })
        });
    }
});


const Users = mongoose.model("Users", usersSchema);

module.exports = Users;
