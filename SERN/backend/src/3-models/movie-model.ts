import { z } from "zod";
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

    public constructor(movie: MovieModel) { // Copy Constructor
        this.id = movie.id;
        this.title = movie.title?.trim();
        this.year = +movie.year;
        this.genre = movie.genre?.trim();
        this.director = movie.director?.trim();
        this.rating = +movie.rating;
        this.description = movie.description?.trim();
        this.image = movie.image;
        this.imageName = movie.imageName;
    }

    // Validation schema for insert:
    // z for zod or Joi for joi, no difference in the schema itself, just in how we call it in validateInsert() below.
    private static insertValidationSchema = z.object({
        id: z.coerce.number().optional(), // id must not be sent on insert
        title: z.string().min(2).max(255),
        year: z.coerce.number().int().min(1888).max(2030),
        genre: z.string().min(2).max(100),
        director: z.string().min(2).max(255),
        rating: z.coerce.number().min(0).max(10),
        description: z.string().max(5000).optional(),
        image: z.any().optional(),
        imageName: z.string().max(500).optional()
    });

    // Validate insert:
    public validateInsert(): void {
        try {
            MovieModel.insertValidationSchema.parse(this); // .parse() throws ZodError if validation fails
        } catch (err: any) {
            err.status = 400;
            throw err;
            // throw new BadRequestError(err.message)
        }
    }

    // Validate with joi and errors model
    // public validateInsert(): void {
    //     const result = MovieModel.insertValidationSchema.validate(this);
    //     if (result.error) throw new BadRequestError(result.error.message);
    // }

    // Validation schema for update:
    private static updateValidationSchema = z.object({
        id: z.coerce.number().int().positive(),
        title: z.string().min(2).max(255),
        year: z.coerce.number().int().min(1888).max(2030),
        genre: z.string().min(2).max(100),
        director: z.string().min(2).max(255),
        rating: z.coerce.number().min(0).max(10),
        description: z.string().max(5000).optional(),
        image: z.any().optional(),
        imageName: z.string().max(500).optional()
    });

    // Validate update:
    public validateUpdate(): void {
        try {
            MovieModel.updateValidationSchema.parse(this); // .parse() throws ZodError if validation fails
        } catch (err: any) {
            err.status = 400;
            throw err;
        }
    }

}
