import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firebaseUid: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    displayName: {
      type: String,
      default: "",
      trim: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    emailVerifiedAt: {
      type: Date,
      default: null,
    },
    authProvider: {
      type: String,
      default: "password",
      trim: true,
    },
    verificationCodeHash: {
      type: String,
      default: null,
      select: false,
    },
    verificationCodeExpiresAt: {
      type: Date,
      default: null,
      select: false,
    },
    verificationLastSentAt: {
      type: Date,
      default: null,
      select: false,
    },
    verificationAttemptsRemaining: {
      type: Number,
      default: 0,
      select: false,
    },
    verificationWindowStartedAt: {
      type: Date,
      default: null,
      select: false,
    },
    verificationSendsInWindow: {
      type: Number,
      default: 0,
      select: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
