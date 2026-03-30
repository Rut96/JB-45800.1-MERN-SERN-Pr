import { z } from "zod";
import { BadRequestError } from "./errors-model";

export class UserModel {
    public id: number;
    public firstName: string;
    public lastName: string;
    public email: string;
    public password: string;
    public roleId: number;

    public constructor(user: UserModel) { // copy constructor
        this.id = user.id;
        this.firstName = user.firstName?.trim();
        this.lastName = user.lastName?.trim();
        this.email = user.email;
        this.password = user.password;
        this.roleId = user.roleId;
    }

    // validation
    private static registerNewUser = z.object({
        id: z.number().optional(),
        firstName: z.string().min(2).max(100),
        lastName: z.string().min(2).max(100),
        email: z.string().min(2).max(100),
        password: z.string().min(5).max(100),
        roleId: z.number().optional()
    });

    public validateRegister(): void {
        try {
            UserModel.registerNewUser.parse(this);
        } catch (err: any) {
            // err.status = 400;
            // throw err;
            throw new BadRequestError(err.message)
        }
    }

}
