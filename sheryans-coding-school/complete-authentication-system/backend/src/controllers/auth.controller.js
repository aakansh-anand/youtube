import userModel from "../models/user.model.js";

export const register = async (req, res) => {
  const { username, email, password } = req.body;
  const isAlreadyExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });
  if (isAlreadyExist) {
    res.status(409).json({
      message: "Username or email already exists",
    });
  }
};
