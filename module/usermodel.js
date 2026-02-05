import { Schema, model } from "mongoose";

const userSchema = new Schema({

    // create User schema (username,password,age)
    username: {
        type: String,
        required: [true, "username is required"],
        minlength: [4, "min lenght should be 4"],
        maxlength: [6, "max lenght should be 6"]
    },
    password: {
        type: String,
        required: [true, "password is required"],
    },
    age: {
        type: Number,
        required: [true, "Age is required"],
        min: [18, "Age should be above 18"],
        max: [25, "Age should be below than 25"]
    },
}, {
    strict: "throw",
    timestamps: true

})

export const UserModel = model("user", userSchema)