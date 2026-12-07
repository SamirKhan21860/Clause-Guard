import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true },
        password: { type: String, required: true },
        scansRemaining: { type: Number, default: 10 }
    },
    { timestamps: true }
);

export default mongoose.model('User', userSchema);
