import z from "zod";
import { BadRequestError } from "./errors-model";

export class CredentialsModel {
    public email: string;
    public password: string;

    public constructor(credentials: CredentialsModel) {
        this.email = credentials.email;
        this.password = credentials.password;
    }

    private static loginUser = z.object({
        email: z.string().email("Invalid email address"),
        password: z.string().min(6, "Password must be at least 6 characters long")
    })

    public validateLoginUser() {
        try{
            CredentialsModel.loginUser.parse(this)
        }catch (error: any) {
            throw new BadRequestError(error.message)
        }
    }
}

