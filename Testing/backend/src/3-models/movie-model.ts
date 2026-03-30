import z from "zod";
import { BadRequestError } from "./errors-model";
import { UploadedFile } from "express-fileupload";

export class MovieModel {
    public id: number;
    public title: string;
    public year: number;
    public genre: string;
    public director: string;
    public rating: number;
    public description: string;
    public image: UploadedFile;
    public imageName: string;

    public constructor(movie: MovieModel) {
        this.id = movie.id;
        this.title = movie.title;
        this.year = +movie.year;
        this.genre = movie.genre;
        this.director = movie.director;
        this.rating = +movie.rating;
        this.description = movie.description;
        this.image = movie.image;
        this.imageName = movie.imageName;
    }

    private static insertValidationSchema = z.object({
        id: z.coerce.number().optional(),
        title: z.string().min(2).max(100),
        year: z.coerce.number().min(1900).max(2030),
        genre: z.string().min(2).max(100),
        director: z.string().min(2).max(100),
        rating: z.coerce.number().min(0).max(10),
        description: z.string().min(2).max(5000),
        image: z.any().optional(),
        imageName: z.string().min(2).max(100).optional()
    })

    // validate insert
    public validateInsert(): void {
        try {
            MovieModel.insertValidationSchema.parse(this);
        } catch (err: any) {
            throw new BadRequestError(err.message);
        }
    }

    private static updateValidationSchema = z.object({
        id: z.coerce.number().int().positive(),
        title: z.string().min(2).max(100).optional(),
        year: z.coerce.number().min(1900).max(2030).optional(),
        genre: z.string().min(2).max(100).optional(),
        director: z.string().min(2).max(100).optional(),
        rating: z.coerce.number().min(0).max(10).optional(),
        description: z.string().min(2).max(5000).optional(),
        image: z.any().optional(),
        imageName: z.string().min(2).max(100).optional()
    })

    public validateUpdate(): void {
        try {
            MovieModel.updateValidationSchema.parse(this);
        } catch (err: any) {
            throw new BadRequestError(err.message);
        }
    }
}