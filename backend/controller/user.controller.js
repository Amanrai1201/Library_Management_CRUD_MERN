import User from "../model/user.model.js";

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
    const user = await User.create(body);
    new User(body).save();
    console.log(user);
    if (user) {
      return res.status(200).json({
        message: "User Created Successfully",
        success: true,
      });
    }
  } catch (error) {
    return res.status(500).json({
      message: "error.message",
      success: false,
    });
  }
};

const handleLoginController = async () => {};

export { handleLoginController, handleSignUpController };
