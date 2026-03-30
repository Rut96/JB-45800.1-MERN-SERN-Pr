import express, { NextFunction, Request, Response } from "express";
import { userService } from "../4-services/user-service";

class UserController {

    public readonly router = express.Router();

    public constructor() {
        this.router.post("/register", this.register);
        this.router.post("/login", this.login);
    }

    public async register(req: Request, res: Response, next: NextFunction) {
        try {
            const token = await userService.register(req.body);
            res.send(token);

        } catch (err: any) { next(err) }
    }

    public async login(req: Request, res: Response, next: NextFunction) {
        try {
            const token = await userService.login(req.body);
            res.send(token);

        } catch (err: any) { next(err) }
    }

}

export const userController = new UserController();
