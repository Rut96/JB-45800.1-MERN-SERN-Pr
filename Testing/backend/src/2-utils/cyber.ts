import jwt, { SignOptions } from "jsonwebtoken";
import { UserModel } from "../3-models/user-model";
import { appConfig } from "./app-config";
import crypto from "crypto";

class Cyber {

    public getNewToken(user: UserModel): string {
        delete user.password; // remove password from the user object before generating the token

        const payload = { user }

        const options: SignOptions = {
            expiresIn: "2h"
        }

        const token = jwt.sign(payload, appConfig.jwtSecret, options);
        return token;
    }

    public hashPassword(plainPassword: string): string {
        if (!plainPassword) return null;
        return crypto.createHmac("sha256", appConfig.hashSalt).update(plainPassword).digest("hex");
    }

    public isTokenValid(token: string): boolean {
        try{
            if (!token) return false;
            jwt.verify(token, appConfig.jwtSecret);
            return true;
        }catch (error) {
            return false;
        }
    }

    public validateAdmin(token: string): boolean {
        if (!token) return false;
        const payload = jwt.decode(token) as { user: UserModel };
        const user = payload?.user;
        return user?.roleId === 1; // assuming roleId 1 is for admin
    }

}

export const cyber = new Cyber();