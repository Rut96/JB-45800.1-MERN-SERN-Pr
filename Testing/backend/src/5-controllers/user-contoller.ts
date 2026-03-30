import express, { NextFunction, Request, Response } from "express";
import { UserModel } from "../3-models/user-model";
import { userService } from "../4-services/user-service";
import { CredentialsModel } from "../3-models/credentials-model";

class UserController {
    
    public readonly router = express.Router();

    constructor() {
        this.router.post("/register", this.register);
        this.router.post("/login", this.login);
    }

    private register = async (request: Request, response: Response, next: NextFunction) => {
        try {
            const user = new UserModel(request.body);
            const token = await userService.register(user);
            response.send(token);
        } catch (error: any) {
            next(error);
        }
    }

    private login = async (request: Request, response: Response, next: NextFunction) => {
        try {
            const credentials = new CredentialsModel(request.body);
            const token = await userService.login(credentials);
            response.send(token);
        } catch (error: any) {
            next(error);
        }
    }
}

export const userController = new UserController();