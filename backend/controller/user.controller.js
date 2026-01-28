import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const handleSignUpController = async (req, res) => {
  const body = req.body;
  // validation ki data frontend se hi aa raha hai ya nahi
  if (!body?.firstName || !body?.Email || !body?.Password) {
    return res.status(500).json({
      message: "All fileds are Required",
      success: false,
    });
  }
  try {
    const hashedPassword = await bcrypt.hash(body.Password, 10);

    const user = await User.create({ ...body, Password: hashedPassword });
    // new User(body).save();
    console.log(user);
    if (user) {
      return res.status(200).json({
        message: "User Created Successfully",
        success: true,
        id: user?._id,
      });
    }
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

const handleLoginController = async (req, res) => {
  const body = req.body;
  if (!body.Password || !body.Email) {
    return res.status(500).json({
      message: "All fileds are Required",
      success: false,
    });
  }

  const user = await User.findOne({ Email: body.Email });

  if (!user) {
    return res.status(500).json({
      message: "User Not Found",
      success: false,
    });
  }

  const isPasswordMatched = await bcrypt.compare(body.Password, user.Password);
  console.log(isPasswordMatched, "passwordmatched??");

  if (!isPasswordMatched) {
    return res.status(500).json({
      message: "Incorrect Password",
      success: false,
    });
  }

  const token = jwt.sign(
    { email: user.Email, id: user._id },
    process.env.SECRET_KEY,
  );

  res.status(200).json({
    message: "User Logged In successfully",
    success: true,
    token: token,
  });
};

export { handleLoginController, handleSignUpController };
