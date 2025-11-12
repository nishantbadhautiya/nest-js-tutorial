import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

/*
A class-based middleware in NestJS is a class that:
  * Implements the NestMiddleware interface.
  * Has a use(req, res, next) method.
  * Can use NestJS decorators like @Injectable() — enabling dependency injection (unlike functional middleware).
*/

@Injectable()
export class LoggerClassMiddleware implements NestMiddleware{
  use(req: Request, res: Response, next: NextFunction){
    const start = Date.now();
    const now = new Date().toISOString();
    res.on('finish', () => {
      const duration = Date.now() - start;
      console.log(
        `[${now}] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`,
      );
    });
    next();
  }
}
