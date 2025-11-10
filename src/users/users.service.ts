import { Injectable, Logger } from '@nestjs/common';
import { Users } from './usersType';

@Injectable()
export class UsersService {
  private readonly users = [] as Users[];

  createUser(id: number, name: string, email: string): Users {
    if(this.users.find((user) => user.id === id)) {
      Logger.log('true');
      throw new Error('User with this ID already exists');
      
    }
    const newUser: Users = { id: id, name, email };
    this.users.push(newUser);
    return newUser;
  }

  getUsers(): Users[] {
    return this.users;
  }

  getUserById(id: number): Users | undefined {
    return this.users.find((user) => user.id === id);
  }

  deleteUser(id: number): Users[] {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) {
      throw new Error('User not found');
    }
    this.users.splice(index, 1) as Users[];
    return this.users;
  }
}
