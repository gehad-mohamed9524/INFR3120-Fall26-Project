
const mongoose = require('mongoose');

// Define the fields required for a user account
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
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
        select: false
    }

}, { timestamps: true });

// Export the User model
module.exports = mongoose.model('User', userSchema);
