import User from "../models/Users.js";
import bcrypt from "bcrypt";

export default function registerSignupRoute(app) {
  app.post("/signup", async (req, res) => {
    try {
      const { username, email, password } = req.body;

      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.status(400).json({
          message: "Email already exists",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        username,
        email,
        password: hashedPassword,
      });

      res.status(201).json({
        message: "User Created",
        user,
      });
    } catch (err) {
      res.status(500).json(err);
    }
  });
}
