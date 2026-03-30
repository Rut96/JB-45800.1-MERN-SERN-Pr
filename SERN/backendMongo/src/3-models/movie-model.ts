import { Document, Schema, model } from "mongoose";

// 1. Interface describing a movie model:
export interface IMovieModel extends Document {
    title: string;
    year: number;
    genre: string;
    director: string;
    rating: number;
    description: string;
    image: any; // UploadedFile from express-fileupload (not saved to DB)
    imageName: string;
}

// 2. Schema describing rules regarding movie model:
export const MovieSchema = new Schema<IMovieModel>({
    title:       { type: String, required: true, minlength: 2, maxlength: 255 },
    year:        { type: Number, required: true, min: 1888, max: 2030 },
    genre:       { type: String, required: true, minlength: 2, maxlength: 100 },
    director:    { type: String, required: true, minlength: 2, maxlength: 255 },
    rating:      { type: Number, required: true, min: 0, max: 10 },
    description: { type: String, maxlength: 5000 },
    imageName:   { type: String, maxlength: 500 },
}, {
    versionKey: false, // do not add __v to added documents
});

// 3. Model ("modelName", modelSchema, collection):
export const MovieModel = model<IMovieModel>("MovieModel", MovieSchema, "movies");
