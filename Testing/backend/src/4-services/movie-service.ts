import { fileSaver } from "uploaded-file-saver";
import { dal } from "../2-utils/dal";
import { appConfig } from "../2-utils/app-config";
import { MovieModel } from "../3-models/movie-model";
import { OkPacketParams } from "mysql2";
import { NotFoundError } from "../3-models/errors-model";

class MovieService {

    public async getAllMovies(): Promise<MovieModel[]> {
        const sql = `SELECT id, title, year, genre, director, rating, description, CONCAT('${appConfig.imagesWebPath}', imageName) as imageName FROM movies`;
        const movies = await dal.execute(sql);
        return movies as MovieModel[];
    }

    public async getMovieById(id: number): Promise<MovieModel> {
        const sql = `SELECT id, title, year, genre, director, rating, description, CONCAT('${appConfig.imagesWebPath}', imageName) as imageName FROM movies WHERE id = ?`;
        const values = [id];
        const movies = await dal.execute(sql, values) as MovieModel[];
        const movie = movies[0];
        return movie;
    }

    public async addMovie(movie: MovieModel): Promise<MovieModel> {
        movie.validateInsert();
        const imageName = movie.image ? await fileSaver.add(movie.image) : null;
        const sql = "INSERT INTO movies VALUES(DEFAULT, ?, ?, ?, ?, ?, ?, ?)";
        const values = [movie.title, movie.year, movie.genre, movie.director, movie.rating, movie.description, imageName];
        const successParams: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;
        const dbMovies = await this.getMovieById(successParams.insertId);
        return dbMovies;
    }

        public async updateMovie(movie: MovieModel): Promise<MovieModel> {
        movie.validateUpdate();
        const oldImageName = await this.getImageName(movie.id);
        const newImageName = movie.image ? await fileSaver.update(oldImageName, movie.image) : oldImageName;
        
        const sql = "UPDATE movies SET title = ?, year = ?, genre = ?, director = ?, rating = ?, description = ?, imageName = ? WHERE id = ?";
        const values = [movie.title, movie.year, movie.genre, movie.director, movie.rating, movie.description, newImageName, movie.id];
        const successParams: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;
        if (successParams.affectedRows === 0) throw new NotFoundError(`id ${movie.id} not found`);
        const dbMovies = await this.getMovieById(movie.id);
        return dbMovies;
    }

    public async deleteMovie(id: number): Promise<void> {
        const oldImageName = await this.getImageName(id);
        
        const sql = "DELETE FROM movies WHERE id = ?";
        const values = [id];
        
        const successParams: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;
        if (successParams.affectedRows === 0) throw new NotFoundError(`id ${id} not found`);
        
        await fileSaver.delete(oldImageName);
    }

    private  async getImageName(id: number): Promise<string> {
        const sql = "SELECT imageName FROM movies WHERE id = ?";
        const values = [id];
        const movies = await dal.execute(sql, values) as MovieModel[];
        const movie = movies[0];
        return movie.imageName;
    }
}

export const movieService = new MovieService();