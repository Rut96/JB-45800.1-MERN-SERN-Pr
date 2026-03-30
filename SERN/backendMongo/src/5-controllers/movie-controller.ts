import express, { NextFunction, Request, Response } from "express";
import { movieService } from "../4-services/movie-service";
import { StatusCode } from "../3-models/enums";
import { fileSaver } from "uploaded-file-saver";
import { securityMiddleware } from "../6-middleware/security-middleware";

class MovieController {

    public readonly router = express.Router();

    public constructor() {
        this.router.get("/movies", this.getAllMovies);
        this.router.get("/movies/:id", this.getOneMovie);
        this.router.post("/movies", securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.addMovie);
        this.router.put("/movies/:id", securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.updateMovie);
        this.router.delete("/movies/:id", securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.deleteMovie);
        this.router.get("/movies/images/:imageName", this.getImageFile);
    }

    private async getAllMovies(req: Request, res: Response, next: NextFunction) {
        try {
            const movies = await movieService.getAllMovies();
            res.json(movies);
        } catch (err: any) {
            next(err)
        }
    }

    private async getOneMovie(req: Request, res: Response, next: NextFunction) {
        try {
            const id = req.params.id as string;
            const movie = await movieService.getOneMovie(id);
            res.json(movie);
        } catch (err: any) {
            next(err);
        }
    }

    private async addMovie(req: Request, res: Response, next: NextFunction) {
        try {
            req.body.image = req.files?.image;
            const dbMovie = await movieService.addMovie(req.body);
            res.status(StatusCode.Created).json(dbMovie);
        } catch (err: any) {
            next(err);
        }
    }

    private async updateMovie(req: Request, res: Response, next: NextFunction) {
        try {
            req.body._id = req.params.id as string;
            req.body.image = req.files?.image;
            const dbMovie = await movieService.updateMovie(req.body);
            res.json(dbMovie);
        } catch (err: any) {
            next(err);
        }
    }

    private async deleteMovie(req: Request, res: Response, next: NextFunction) {
        try {
            const id = req.params.id as string;
            await movieService.deleteMovie(id);
            res.status(StatusCode.NoContent).json();
        } catch (err: any) {
            next(err);
        }
    }

    private async getImageFile(req: Request, res: Response, next: NextFunction) {
        try {
            const imageName = req.params.imageName.toString();
            const absolutePath = fileSaver.getFilePath(imageName);
            res.sendFile(absolutePath);
        } catch (err: any) {
            next(err);
        }
    }

}

export const movieController = new MovieController();
