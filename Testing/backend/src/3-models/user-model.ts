import z from "zod";
import { ca } from "zod/locales";
import { BadRequestError } from "./errors-model";

export class UserModel {
    public id: number;
    public firstName: string;
    public lastName: string;
    public email: string;
    public password: string;
    public roleId: number;

    constructor(user: UserModel) {
        this.id = user.id;
        this.firstName = user.firstName?.trim();
        this.lastName = user.lastName?.trim();
        this.email = user.email;
        this.password = user.password;
        this.roleId = user.roleId;
    }

    private static registerNewUser = z.object({
        firstName: z.string().min(1, "First name is required"),
        lastName: z.string().min(1, "Last name is required"),
        email: z.string().email("Invalid email address"),
        password: z.string().min(6, "Password must be at least 6 characters long"),
        roleId: z.number().int().positive("Role ID must be a positive integer").optional()
    })

    public validateRegisterNewUser() {
        try{
            UserModel.registerNewUser.parse(this)
        }catch (error: any) {
            throw new BadRequestError(error.message)
        }
    }
}
