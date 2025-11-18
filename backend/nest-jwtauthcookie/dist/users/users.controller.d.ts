import { UsersService } from './users.service';
import { ResgistrationReqModel } from 'src/models/resgistration.req.model';
import { LoginReqModel } from 'src/models/login.req.model';
import { RegistrationRespModel } from 'src/models/registration.resp.model';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    userRegistration(reqPayload: ResgistrationReqModel): Promise<RegistrationRespModel>;
    userLogin(reqPayload: LoginReqModel): Promise<RegistrationRespModel>;
}
