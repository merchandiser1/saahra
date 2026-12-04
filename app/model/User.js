import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false }, // bcrypt hash

    // Refresh tokens ka sirf hash save hota hai (har device ka alag)
    refreshTokens: { type: [String], default: [], select: false },

    // Galat password se bachav
    loginAttempts: { type: Number, default: 0, select: false },
    lockUntil: { type: Date, select: false },

    // Forgot password OTP
    resetCodeHash: { type: String, select: false },
    resetCodeExpires: { type: Date, select: false },
    resetCodeAttempts: { type: Number, default: 0, select: false },
    resetLastSentAt: { type: Date, select: false },
    resetWindowStart: { type: Date, select: false },
    resetSendCount: { type: Number, default: 0, select: false },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);