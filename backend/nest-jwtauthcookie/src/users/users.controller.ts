import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { ResgistrationReqModel } from 'src/models/resgistration.req.model';
import { LoginReqModel } from 'src/models/login.req.model';
import { RegistrationRespModel } from 'src/models/registration.resp.model';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ---------------- Registration Route ----------------
  @Post('register')
  async userRegistration(
    @Body() reqPayload: ResgistrationReqModel,
  ): Promise<RegistrationRespModel> {
    return this.usersService.userRegistration(reqPayload);
  }

  // ---------------- Login Route ----------------
  @Post('login')
  async userLogin(@Body() reqPayload: LoginReqModel): Promise<RegistrationRespModel> {
    return this.usersService.userLogin(reqPayload);
  }
}
