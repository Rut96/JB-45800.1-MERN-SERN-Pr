import express, { NextFunction } from "express";
import { movieService } from "../4-services/movie-service";
import { MovieModel } from "../3-models/movie-model";
import { StatusCode } from "../3-models/enum";
import { fileSaver } from "uploaded-file-saver";
import { securityMiddleware } from "../6-middleware/security-middleware";

class MovieController {

    public readonly router = express.Router();

    public constructor() {
        this.router.get("/movies", this.getAllMovies);
        this.router.get("/movies/:id", this.getMovieById);
        this.router.post("/movies",securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.addMovie);
        this.router.put("/movies/:id", securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.updateMovie);
        this.router.delete("/movies/:id", securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.deleteMovie);
        this.router.get("/movies/images/:imageName", this.getImageFile);

    }

    private async getAllMovies(req: express.Request, res: express.Response, next: NextFunction): Promise<void> {
        try {
            const movies = await movieService.getAllMovies();
            res.json(movies);
        } catch (err: any) {
            // res.status(err.status || 500).send(err.message);
            next(err);
        }
    }

    private async getMovieById(req: express.Request, res: express.Response, next: NextFunction): Promise<void> {
        try {
            const id = +req.params.id;
            const movie = await movieService.getMovieById(id);
            res.json(movie);
        } catch (err: any) {
            // res.status(err.status || 500).send(err.message);
            next(err);
        }
    }

    private async addMovie(req: express.Request, res: express.Response, next: NextFunction): Promise<void> {
        try {
            req.body.image = req.files?.image; 
            const movie = new MovieModel(req.body);
            const addedMovie = await movieService.addMovie(movie);
            // res.status(201).json(addedMovie);
            res.status(StatusCode.CREATED).json(addedMovie);
        } catch (err: any) {
            // res.status(err.status || 500).send(err.message);
            next(err);
        }
    }

    private async updateMovie(req: express.Request, res: express.Response, next: NextFunction): Promise<void> {
        try {
            req.body.id = +req.params.id;
            req.body.image = req.files?.image;
            const movie = new MovieModel(req.body);
            const updatedMovie = await movieService.updateMovie(movie);
            res.json(updatedMovie);
        } catch (err: any) {
            // res.status(err.status || 500).send(err.message);
            next(err);
        }
    }

    private async deleteMovie(req: express.Request, res: express.Response, next: NextFunction): Promise<void> {
        try {
            const id = +req.params.id;
            await movieService.deleteMovie(id);
            res.sendStatus(StatusCode.NO_CONTENT);
        } catch (err: any) {
            // res.status(err.status || 500).send(err.message);
            next(err);
        }
    }

    private async getImageFile(req: express.Request, res: express.Response, next: NextFunction): Promise<void> {
        try {
            const imageName = req.params.imageName.toString();
            const absolutePath = fileSaver.getFilePath(imageName)
            res.sendFile(absolutePath);
        } catch (err: any) {
            // res.status(err.status || 500).send(err.message);
            next(err);
        }
    }

}
export const movieController = new MovieController();