import { userModel } from '../models/users.model.js';

export const userController = async (req, res) => {
  const users = await userModel();
  res.render('index', { users });
};