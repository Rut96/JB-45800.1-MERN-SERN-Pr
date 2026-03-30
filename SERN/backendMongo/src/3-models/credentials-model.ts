// Simple interface for login credentials (no Mongoose schema needed — not a collection):
export interface ICredentialsModel {
    email: string;
    password: string;
}
