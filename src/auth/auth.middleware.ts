import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface JwtPayload {
  userId: number;
  email: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token no proporcionat' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token invàlid' });
  }
};

export const adminMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Suposem que en el token tens isAdmin: true per l'admin
  if (!req.user) {
    return res.status(401).json({ message: 'No auth' });
  }

  if (!(req.user as any).isAdmin) {
    return res.status(403).json({ message: 'No tens permisos d\'administrador' });
  }

  next();
};
