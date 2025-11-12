import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { LoggerClassMiddleware } from './common/middleware/logger.middleware';

@Module({
  imports: [UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer
    .apply(LoggerClassMiddleware)
    // .exclude('users') // exclude users routes
    // .exclude('/')  // exclude http://localhost:PORT
    // .exclude('auth/login', 'auth/register')
    .forRoutes('*')
  }
}
