import { z } from "zod";
import { BadRequestError } from "./errors-model";

export class CredentialsModel {
    public email: string;
    public password: string;

    public constructor(credentials: CredentialsModel) {
        this.email = credentials.email;
        this.password = credentials.password;
    }

    // validation
    private static loginExcitingUser = z.object({
        email: z.string().min(2).max(100),
        password: z.string().min(5).max(100),
    });

    public validateLogin(): void {
        try {
            CredentialsModel.loginExcitingUser.parse(this);
        } catch (err: any) {
            // err.status = 400;
            // throw err;
            throw new BadRequestError(err.message)
        }
    }

}
