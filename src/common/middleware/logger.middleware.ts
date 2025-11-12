import { Request, Response, NextFunction } from 'express';

export function logger(req: Request, res: Response, next: NextFunction) {
  const time = new Date().toISOString();
//   console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  console.log(
    `\x1b[36m[${time}]\x1b[0m \x1b[33m${req.method}\x1b[0m ${req.originalUrl}`,
  );
  next();
}
