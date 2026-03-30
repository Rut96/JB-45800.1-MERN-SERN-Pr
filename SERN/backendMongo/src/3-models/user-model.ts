import { Document, Schema, model } from "mongoose";

// 1. Interface describing a user model:
export interface IUserModel extends Document {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    roleId: number;
}

// 2. Schema describing rules regarding user model:
export const UserSchema = new Schema<IUserModel>({
    firstName: { type: String, required: true, minlength: 2, maxlength: 100 },
    lastName:  { type: String, required: true, minlength: 2, maxlength: 100 },
    email:     { type: String, required: true, unique: true, minlength: 2, maxlength: 100 },
    password:  { type: String, required: true, minlength: 5, maxlength: 200 },
    roleId:    { type: Number, required: true, default: 2 },
}, {
    versionKey: false, // do not add __v to added documents
});

// 3. Model ("modelName", modelSchema, collection):
export const UserModel = model<IUserModel>("UserModel", UserSchema, "users");
