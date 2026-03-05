const jwt = require("jsonwebtoken");

// Generate JWT token and send via cookie
const sendToken = (user, statusCode, res, message) => {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || "7d",
    });

    const options = {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    };

    const { password: _password, ...userWithoutPassword } = user.toObject();

    res.status(statusCode).cookie("token", token, options).json({
        success: true,
        message,
        token,
        user: userWithoutPassword,
    });
};

module.exports = sendToken;
