const authConfig = require("../config/authConfig");
const authService = require("../service/auth.service");

const register = async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.register(email, password);
  const accessToken = authService.generateAccessToken(user);
  const refreshToken = await authService.generateRefreshToken(
    user,
    req.headers["user-agent"],
  );
  res.success({
    accessToken,
    accessTokenTTL: authConfig.accessTokenTTL,
    refreshToken,
  });
};
const refreshToken = async (req, res) => {};
const getCurrentUser = async (req, res) => {
  res.success(req.auth.user);
};
module.exports = { register, getCurrentUser, refreshToken };
