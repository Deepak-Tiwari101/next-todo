import {Model, model, models, Schema} from "mongoose";

interface ITodo {
    email: string;
    password: string;
}

const todoSchema: Schema = new Schema({
    title: {
        type: String,
        required: true,
    },
    completed: {
        type: Boolean,
        default: false
    },
    userID: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }
});

export const Todo: Model<ITodo> = models.Todo || model("Todo", todoSchema);