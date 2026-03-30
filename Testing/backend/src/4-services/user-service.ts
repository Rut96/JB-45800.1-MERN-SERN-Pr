import { OkPacketParams } from "mysql2";
import { dal } from "../2-utils/dal";
import { UserModel } from "../3-models/user-model";
import { appConfig } from "../2-utils/app-config";
import jwt, { SignOptions } from "jsonwebtoken";
import { CredentialsModel } from "../3-models/credentials-model";
import { UnauthorizedError } from "../3-models/errors-model";
import { cyber } from "../2-utils/cyber";

class UserService {

    // register
    public async register(user: UserModel): Promise<string> {
        
        user.validateRegisterNewUser();
        user.roleId = 2; // default role for new users
        user.password = cyber.hashPassword(user.password);

        const sql = "INSERT INTO users (firstName, lastName, email, password, roleId) VALUES (?, ?, ?, ?, ?)";
        const values = [user.firstName, user.lastName, user.email, user.password, user.roleId];
        const successParams: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;
        user.id = successParams.insertId;

        // we will need jwt token
        const token = cyber.getNewToken(user);
        return token;
    }

    // login
    public async login(credentials: CredentialsModel): Promise<string> {
        credentials.validateLoginUser();

        credentials.password = cyber.hashPassword(credentials.password);
        
        const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
        const values = [credentials.email, credentials.password];
        const users = await dal.execute(sql, values) as UserModel[];
        const user = users[0];
        if (!user) {
            throw new UnauthorizedError("Invalid email or password");
        }
        const token = cyber.getNewToken(user);
        return token;
    }



}

export const userService = new UserService();