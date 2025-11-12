import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        { id: '1', name: 'Nishant', email: 'nishant@example.com' },
    ];

    getAll() {
        return this.users
    }

    findOne(id: string) { 
        return this.users.find(user => user.id === id)
    }

    create(user: {name: string, email: string}){
        const newUser = { id: Date.now().toString(), ...user}
        this.users.push(newUser)
        return newUser
    }

    delete(id: string){ 
        this.users = this.users.filter(user=> user.id !== id)
        return {
            deleted: true
        }
    }

}
