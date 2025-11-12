import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { LoggerClassMiddleware } from 'src/common/middleware/logger.middleware';

@Module({
  controllers: [UsersController],
  providers: [UsersService]
})

export class UsersModule implements NestModule{
  // If you only want it for one module (e.g., UsersModule):
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerClassMiddleware).forRoutes('users')
  }
}
