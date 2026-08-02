import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: string,
    required: [true, "Username is required"],
    unique: [true, "Username must be unique"],
  },
  email: {
    type: string,
    required: [true, "Email is required"],
    unique: [true, "Email must be unique"],
  },
  password: {
    type: string,
    required: [true, "Password is required"],
  },
});

// Format for creating a model:
// const modelName = mongoose.model("ModelName", schema);

const userModel = mongoose.model("User", userSchema);
export default userModel;
