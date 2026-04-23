const jwt = require('jsonwebtoken');
import config from '../config/config'

// 生成访问令牌
export const generateAccessToken = (userId: string) => {
  return jwt.sign({ userId, type: 'access' }, config.jwt.accessTokenSecret, {
    expiresIn: config.jwt.accessTokenExpire,
  });
}

// 从请求头提取令牌
export const extractToken = (authorization: string) => {
  if (!authorization?.startsWith(config.auth.tokenPrefix)) {
    return null;
  }
  return authorization.slice(config.auth.tokenPrefix.length);
}

// 验证令牌
export const verifyToken = (token: string) => {
  try {
    return jwt.verify(token, config.jwt.accessTokenSecret);
  } catch (error) {
    return null;
  }
}