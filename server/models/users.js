const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    kindeId: {
      type: String,
      required: true,
      unique: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    firstName: String,
    lastName: String,
    picture: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('user', userSchema);