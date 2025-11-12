const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    role: { type: String, enum: ['student', 'teacher', 'admin'], required: true },
    id: { type: String, unique: true, sparse: true }, // for teachers/admins
    class: { type: String }, // for students and teachers
    subject: { type: String }, // for teachers
    tempPassword: { type: Boolean, default: true }, // true if using temp password
    enrolledClass: { type: String }, // for students
});

const UserModel = mongoose.model('users', UserSchema);
module.exports = UserModel;
