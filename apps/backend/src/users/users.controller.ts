import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiResponse, User } from 'shared-types';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll(): Promise<ApiResponse<User[]>> {
    try {
      const users = await this.usersService.findAll();
      return {
        success: true,
        data: users,
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch users',
      };
    }
  }
}