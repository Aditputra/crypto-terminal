import { loginOrCreateUser } from "../services/auth.service.js";

export const login = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) throw new Error("Email required");

    const user = await loginOrCreateUser(email);

    res.json(user);
  } catch (err) {
    next(err);
  }
};
