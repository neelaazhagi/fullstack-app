import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './users.entity';
import { ResgistrationReqModel } from 'src/models/resgistration.req.model';
import { LoginReqModel } from 'src/models/login.req.model';
import { RegistrationRespModel } from 'src/models/registration.resp.model';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userRepository: Repository<User>) {}

  // ---------------- Registration Validations ----------------
  private async registrationValidations(reqPayload: ResgistrationReqModel): Promise<string> {
    if (!reqPayload.email) return 'Email cannot be empty';
    const emailRule = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRule.test(reqPayload.email.toLowerCase())) return 'Invalid email format';
    if (reqPayload.password !== reqPayload.confirmPassword) return 'Confirm password must match password';

    const existingUser = await this.userRepository.findOne({ where: { email: reqPayload.email } });
    if (existingUser) return 'User already exists';

    return '';
  }

  // ---------------- Password Hashing ----------------
  private async getPasswordHash(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }

  // ---------------- User Registration ----------------
  public async userRegistration(reqPayload: ResgistrationReqModel): Promise<RegistrationRespModel> {
    const result = new RegistrationRespModel();

    const errorMessage = await this.registrationValidations(reqPayload);
    if (errorMessage) {
      result.status = false;
      result.message = errorMessage;
      return result;
    }

    const newUser = new User();
    newUser.firstName = reqPayload.firstName;
    newUser.lastName = reqPayload.lastName;
    newUser.email = reqPayload.email;
    newUser.password = await this.getPasswordHash(reqPayload.password);

    const savedUser = await this.userRepository.save(newUser);

    result.status = true;
    result.message = 'Account created successfully!';
    result.data = {
      userId: savedUser.userId,
      firstName: savedUser.firstName,
      lastName: savedUser.lastName,
      email: savedUser.email,
    };

    return result;
  }

  // ---------------- User Login ----------------
  public async userLogin(reqPayload: LoginReqModel): Promise<RegistrationRespModel> {
    const result = new RegistrationRespModel();

    const user = await this.userRepository.findOne({ where: { email: reqPayload.email } });
    if (!user) {
      result.status = false;
      result.message = 'User not found';
      return result;
    }

    const match = await bcrypt.compare(reqPayload.password, user.password);
    if (!match) {
      result.status = false;
      result.message = 'Incorrect password';
      return result;
    }

    result.status = true;
    result.message = 'Login successful';
    result.data = {
      userId: user.userId,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    };

    return result;
  }
}
