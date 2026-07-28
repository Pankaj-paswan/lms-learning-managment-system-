const mongoose = require('mongoose');

// 1. Define the User Schema (No encryption for now)
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // Ensures no two users can sign up with the exact same email
    },
    password: {
      type: String,
      required: true, // Saving exactly as the user types it on the frontend
    },
  },
  {
    timestamps: true, // Automatically tracks when a user was created or updated
  }
);

// 2. Create the Model
const User = mongoose.model('User', userSchema);

// 3. Export the Model so your server.js file can use it
module.exports = User;