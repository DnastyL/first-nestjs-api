import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { UsersService } from './users.service';
import type { Users } from './usersType';

@Controller('users')
export class UsersController {
  constructor(private readonly Users: UsersService) {}

  @Get()
  getUsers(): Users[] {
    return this.Users.getUsers();
  }
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Users | undefined {
    // ParseIntPipe garante que 'id' é um número
    return this.Users.getUserById(id);
  }

  @Post()
  calcularImc(@Body() usersRequest: Users): Users[] {
    this.Users.createUser(
      usersRequest.id,
      usersRequest.name,
      usersRequest.email,
    );
    return this.Users.getUsers();
  }
  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number): Users[] {
    return this.Users.deleteUser(id);
  }
}
