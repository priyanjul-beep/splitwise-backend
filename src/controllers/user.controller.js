const userService = require("../services/user.service");

exports.createUser = async (req, res) => {
  const user = await userService.createUser(req.body);
  res.status(201).json(user);
};

exports.getUser = async (req, res) => {
  const user = await userService.getUser(req.params.id);
  res.json(user);
};
