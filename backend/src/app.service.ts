import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private users = [
    { id: 1, name: 'Deepak' },
    { id: 2, name: 'Akshu' },
  ];

  getHello(): string {
    return 'Hello World!';
  }

  getUsers(): any[] {
    return this.users;
  }

  createUser(createUserDto: any): any {
    const newUser = {
      id: this.users.length + 1,
      name: createUserDto.name,
    };
    this.users.push(newUser);
    return {
      message: 'User created successfully',
      data: newUser,
    };
  }
}
