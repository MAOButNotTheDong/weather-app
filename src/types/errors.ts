type ErrorType = "not_found" | "server";

export class ApiError extends Error {
    type: ErrorType;

    constructor(message: string, type: ErrorType) {
        super(message);
        this.type = type;
    }
}
