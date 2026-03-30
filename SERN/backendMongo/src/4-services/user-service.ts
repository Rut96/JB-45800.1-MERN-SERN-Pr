import { IUserModel, UserModel } from "../3-models/user-model";
import { ICredentialsModel } from "../3-models/credentials-model";
import { UnauthorizedError } from "../3-models/errors-model";
import { appConfig } from "../2-utils/app-config";
import { cyber } from "../2-utils/cyber";

class UserService {

    // user here is req.body — a plain object, not a Mongoose Document.
    public async register(user: Partial<IUserModel>): Promise<string> {

        user.roleId = 2;
        user.password = cyber.hash(user.password);

        // Mongoose validates according to the schema rules on create:
        const dbUser = await UserModel.create({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            password: user.password,
            roleId: user.roleId
        });

        const token = cyber.getNewToken(dbUser as any);
        return token;
    }

    public async login(credentials: ICredentialsModel): Promise<string> {

        credentials.password = cyber.hash(credentials.password);

        const user = await UserModel.findOne({
            email: credentials.email,
            password: credentials.password
        }).lean() as any;

        if (!user) throw new UnauthorizedError(`Incorrect email or password`);

        user.id = user._id;

        const token = cyber.getNewToken(user);
        return token;
    }
}

export const userService = new UserService();
