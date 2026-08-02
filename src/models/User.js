import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Naam likhna zaroori hai"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email likhna zaroori hai"],
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, "Password likhna zaroori hai"],
        minlength: [6, "Password kam az kam 6 characters ka hona chahiye"]
    }
}, {
    timestamps: true // Is se 'createdAt' aur 'updatedAt' khud ba khud ban jayenge
});

const User = mongoose.model("User", userSchema);
export default User;