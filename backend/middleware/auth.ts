import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface AuthRequest extends Request {
  siteCode?: string;
  adminId?: string;
}

const verifyToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'No token provided',
        error: 'Authorization header missing or invalid format'
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      siteCode?: string;
      adminId?: string;
    };

    req.siteCode = decoded.siteCode;
    req.adminId = decoded.adminId;

    next();
  } catch (error: any) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        message: 'Invalid token',
        error: 'Token is malformed or invalid'
      });
    }

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        message: 'Token expired',
        error: 'Token has expired, please login again'
      });
    }

    return res.status(401).json({
      message: 'Authentication failed',
      error: error.message
    });
  }
};

export = verifyToken;
