import jwt from "jsonwebtoken";
import User from "../model/user.model.js";

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  try {
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(500).json({
        message: "Invalid Token",
        success: false,
      });
    }

    const token = authHeader.split(" ")[1];
    const verified = jwt.verify(token, process.env.SECRET_KEY);

    if (!verified) {
      return res.status(500).json({
        message: "Invalid Token",
        success: false,
      });
    }
    const verifiedUser = await User.findOne({ Email: token.email }).select(
      "-Password",
    );

    if (verifiedUser) {
      return res.status(401).json({
        message: "User not found",
        success: false,
      });
    }

    req.user = verifiedUser;
  } catch (error) {
    // 1️⃣ Token expired
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired, please login again",
      });
    }

    // 2️⃣ Invalid token / malformed token
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }

    // 3️⃣ Token not active yet (rare but real)
    if (error.name === "NotBeforeError") {
      return res.status(401).json({
        success: false,
        message: "Token not active yet",
      });
    }

    // 4️⃣ MongoDB / Mongoose cast error (invalid ObjectId)
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID format",
      });
    }

    // 5️⃣ Any unexpected server error
    console.error("Auth Middleware Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export default authMiddleware;
