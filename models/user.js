const mongoose = require("mongoose");
const validator = require("validator");
const User = mongoose.model("User", {
  username: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
    minlength: 8,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
    validate(value) {
      if (!validator.isEmail(value)) {
        throw new Error("Email is invalid");
      }
  },
  age: {
    type: Number,
    default: 0,
    validate(value) {
      if (value <= 0) {
        throw new Error("Age must be a positive number");
      }
    },
  },
  city: {
    type: String,
    trim: true,
  },
}});
module.exports = User;
