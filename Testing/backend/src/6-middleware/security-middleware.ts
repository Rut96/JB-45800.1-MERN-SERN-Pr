import { NextFunction, Request, Response } from "express";
import { cyber } from "../2-utils/cyber";
import { ForbiddenError } from "../3-models/errors-model";

class SecurityMiddleware {

    public validateToken(req: Request, res: Response, next: NextFunction): void {
        const header = req.headers.authorization;

        const token = header?.substring(7); // remove "Bearer " from the header value

        if(!cyber.isTokenValid(token)){
            next(new ForbiddenError("Invalid or missing token"));   
            return;
        }
        next();
    }

    public validateAdmin(req: Request, res: Response, next: NextFunction): void {
        const header = req.headers.authorization;
        const token = header?.substring(7); // remove "Bearer " from the header value

        if(!cyber.validateAdmin(token)){
            next(new ForbiddenError("Admin privileges required"));   
            return;
        }
        next();
    }
}

export const securityMiddleware = new SecurityMiddleware();