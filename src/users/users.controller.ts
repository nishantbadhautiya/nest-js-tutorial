import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service'


@Controller('users')

export class UsersController {
    constructor(private readonly userServices:UsersService){

    }
    @Get()
    getAllUsers() {
        return this.userServices.getAll()
    }

    @Get(':id')
    getOneUser(@Param('id') id: string) { 
        return this.userServices.findOne(id)
    }

    @Post()
    createUser(@Body() body: {name: string, email: string}){
        return this.userServices.create(body)
    }

    @Delete(':id')
    deleteUser(@Param('id') id: string){ 
        return this.userServices.delete(id)
    }
}
