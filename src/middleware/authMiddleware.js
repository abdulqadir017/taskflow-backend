import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    let token;

    // Check karo request ke Headers mein Bearer token aaya hai ya nahi
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            // "Bearer <TOKEN>" se sirf Token alag kar lo
            token = req.headers.authorization.split(" ")[1];

            // Token decode/verify karo
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Verified user ko req object mein attach kar do (password ke bagair)
            req.user = await User.findById(decoded.id).select("-password");

            next(); // Step clear ho gaya, agle controller par jao
        } catch (error) {
            return res.status(401).json({ message: "Unauthorized: Token invalid ya expire ho chuka hai!" });
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Unauthorized: Koi token nahi mila!" });
    }
};