const prisma = require("../libs/prisma");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authConfig = require("../config/authConfig");
const randomString = require("../utils/randomString");

class AuthService {
  async register(email, password) {
    // Hash password with bcrypt
    const hash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        password: hash,
      },
    });
    console.log(user);
    return user;
  }

  // ham tao token cho user
  generateAccessToken(user) {
    const expiresAt = Math.floor(Date.now() / 1000) + authConfig.accessTokenTTL;
    const tokenPayload = {
      sub: user.id,
      exp: expiresAt,
    };
    const accessToken = jwt.sign(tokenPayload, authConfig.jwtSecret);
    return accessToken;
  }

  // ham refreshToken cho user
  async generateRefreshToken(user, userAgent) {
    let refreshToken,
      exists = false;

    do {
      refreshToken = randomString(32);
      const count = await prisma.refreshToken.count({
        where: {
          token: refreshToken,
        },
      });
      exists = count > 0;
    } while (exists);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + authConfig.refreshTokenTTL);

    const saveRefreshToken = await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt,
        userAgent,
      },
    });
    console.log(saveRefreshToken);
    return saveRefreshToken.token;
  }

  //ham lay thong tin user
  async getUserById(id) {
    const users = await prisma.user.findUnique({
      select: {
        id: true,
        username: true,
        email: true,
        firstName: true,
        lastName: true,
        avatar: true,
        isVerified: true,
        emailVerifiedAt: true,
      },
      where: {
        id,
      },
    });
    return users;
  }
}

module.exports = new AuthService();
