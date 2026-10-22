import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  name: string;
  password?: string;
  profileImage?: string;
  college?: string;
  branch?: string;
  semester?: number;
  role: "student" | "teacher";
  isUnlimitedAccess: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const hasUnlimitedAccess = (college?: string, email?: string) => {
  const normalizedCollege = (college || "").toLowerCase();
  const normalizedEmail = (email || "").toLowerCase();
  return normalizedCollege.includes("poornima") || normalizedEmail.includes("poornima");
};

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
    },
    password: {
      type: String,
    },
    profileImage: {
      type: String,
    },
    college: {
      type: String,
    },
    branch: {
      type: String,
    },
    semester: {
      type: Number,
    },
    role: {
      type: String,
      enum: ["student", "teacher"],
      default: "student",
    },
    isUnlimitedAccess: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>("User", userSchema);
