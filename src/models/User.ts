import {Model, model, models, Schema} from "mongoose";

interface IUser {
    email: string;
    password: string;
}

const userSchema: Schema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    }
});

export const User: Model<IUser> = models.User || model("User", userSchema);