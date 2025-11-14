import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cors from 'cors'
import morgan from 'morgan'
import compression from 'compression'
import rateLimit from 'express-rate-limit';
import helmet from 'helmet'
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv'
dotenv.config()

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cors())
  app.use(morgan('dev'))
  app.use(compression())
  app.use(helmet())
  app.use(cookieParser())
  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      max: 5000,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
