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

@Controller('users')
export class UsersController {
  /*
  GET: users/:id
  POST: users/:id ✅
  PUT: users/:id
  PATCH: users/:id
  DELETE: users/:id
*/

  // type TUserInfo = {
  //     name:string,
  //     age:number,
  //     nationality:string
  // }
  @Post()
  @HttpCode(300)
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  createUser(@Body() user: {}) {
    return user;
  }

  // GET: users
  @Get() //
  findAllUsers(@Query('role') role?: 'admin' | 'super-admin') {
    return role;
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
    return { id };
  }

  @Patch(':id')
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  updOne(@Body() userInfo: {}, @Param('id') id: string) {
    return { id, ...userInfo };
  }

  @Put()
  updateUser() {
    return;
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return { id };
  }
}
