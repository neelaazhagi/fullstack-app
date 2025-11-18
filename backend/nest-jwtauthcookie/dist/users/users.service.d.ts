import { Repository } from 'typeorm';
import { User } from './users.entity';
import { ResgistrationReqModel } from 'src/models/resgistration.req.model';
import { LoginReqModel } from 'src/models/login.req.model';
import { RegistrationRespModel } from 'src/models/registration.resp.model';
export declare class UsersService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    private registrationValidations;
    private getPasswordHash;
    userRegistration(reqPayload: ResgistrationReqModel): Promise<RegistrationRespModel>;
    userLogin(reqPayload: LoginReqModel): Promise<RegistrationRespModel>;
}
