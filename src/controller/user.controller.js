const UserService = require("../service/user.service");

const getAll = async (req, res) => {
  const users = await UserService.getAll();
  res.success(users);
};

module.exports = { getAll };
