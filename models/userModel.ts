import mongoose from "mongoose";

const UserScema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Please add user name"] },
    phone: {
      type: String,
      required: [true, "please add phone number"],
      unique: [true, "This number is already exist"],
    },
    password: {
      type: String,
      required: [true, "Please add password"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", UserScema);
