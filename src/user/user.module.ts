import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [UserController], // All request-handling controllers in this module
  providers: [UserService, PrismaService], // All services/helpers that this module needs
})

export class UserModule {}


/*
providers: [UserService, PrismaService] --> These classes are dependency injectable services
PrismaService  ---> Manages the database connection and gives access to Prisma Client.
*/