import { Injectable } from '@nestjs/common';
import { User } from 'shared-types';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: '550e8400-e29b-41d4-a716-446655440001',
      email: 'alice@example.com',
      name: 'Alice Johnson',
      createdAt: new Date('2024-01-15'),
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440002',
      email: 'bob@example.com',
      name: 'Bob Smith',
      createdAt: new Date('2024-02-20'),
    },
    {
      id: '550e8400-e29b-41d4-a716-446655440003',
      email: 'charlie@example.com',
      name: 'Charlie Brown',
      createdAt: new Date('2024-03-10'),
    },
  ];

  async findAll(): Promise<User[]> {
    return this.users;
  }
}