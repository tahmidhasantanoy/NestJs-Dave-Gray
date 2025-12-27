import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}
  @Post()
  @HttpCode(300)
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  createUser(
    @Body()
    user: {
      name: string;
      age: number;
      nationality: string;
      email: string;
    },
  ) {
    return this.userService.createUser(user);
  }

  // GET: users
  @Get() //
  findAllUsers(@Query('role') role?: 'admin' | 'super-admin') {
    return this.userService.findAllUsers(role);
  }

  // Must go above of dynamic route
  // GET: users/interns
  @Get('interns')
  findInterns() {
    return 'interns';
  }

  // GET: users/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(':id')
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  updOne(@Body() userInfo: {}, @Param('id') id: string) {
    return this.userService.updateOne(+id, userInfo);
  }

  @Put()
  updateUser() {
    return;
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(+id);
  }
}
