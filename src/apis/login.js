import jwt from "jsonwebtoken";
import User from "../models/Users.js";
import bcrypt from "bcrypt";

export default function registerLoginRoute(app) {
  app.post("/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });

      if (!user) {
        return res.status(400).json({
          message: "User not found",
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({
          message: "Invalid password",
        });
      }

      const token = jwt.sign({ id: user._id }, "mysecretkey", {
        expiresIn: "1d",
      });

      res.json({
        token,
        message: "Login Successful",
      });
    } catch (err) {
      res.status(500).json(err);
    }
  });
}