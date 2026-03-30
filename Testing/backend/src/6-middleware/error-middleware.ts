import { NextFunction, Request, Response } from "express";
import { StatusCode } from "../3-models/enum";
import { NotFoundError } from "../3-models/errors-model";

class ErrorMiddleware {
    
    public catchAll(err: any, req: Request, res: Response, next: NextFunction): void {
        console.log(err);

        const status = err.status || StatusCode.INTERNAL_SERVER_ERROR

        const isCrash = status >= 500 && status <= 599

        const message = isCrash ? "Something went wrong, please try again later" : err.message;

        res.status(status).send(message);
    }

    public routeNotFound(req: Request, res: Response, next: NextFunction): void {
        next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
    }
}

export const errorMiddleware = new ErrorMiddleware();