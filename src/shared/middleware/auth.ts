import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../../lib/tokens';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.accessToken;

  if (!token) {
    return res.status(401).json({ message: 'Не авторизовано' });
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ message: 'Прострочений токен' });
  }
};
