import { StatusCode } from "./enum";

abstract class ClientError {
    protected constructor(public status: StatusCode, public message: string) {}
}

export class BadRequestError extends ClientError {
    public constructor(message: string) {
        super(StatusCode.BAD_REQUEST, message);
    }
}

export class UnauthorizedError extends ClientError {
    public constructor(message: string) {
        super(StatusCode.UNAUTHORIZED, message);
    }
}

export class ForbiddenError extends ClientError {
    public constructor(message: string) {
        super(StatusCode.FORBIDDEN, message);
    }
}

export class NotFoundError extends ClientError {
    public constructor(message: string) {
        super(StatusCode.NOT_FOUND, message);
    }
}

export class InternalServerError extends ClientError {
    public constructor(message: string) {
        super(StatusCode.INTERNAL_SERVER_ERROR, message);
    }
}