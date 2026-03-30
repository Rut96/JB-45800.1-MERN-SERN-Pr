import axios from "axios";
import { appConfig } from "../Utils/AppConfig";
import { MovieModel } from "../Models/MovieModel";

class MovieService {

    public async getAllMovies(): Promise<MovieModel[]> {
        const response = await axios.get<MovieModel[]>(appConfig.moviesUrl);
        const movies = response.data;
        return movies;
    }

    public async getMovieById(movieId: number): Promise<MovieModel> {
        const response = await axios.get<MovieModel>(`${appConfig.moviesUrl}/${movieId}`);
        const movie = response.data;
        return movie;
    }

    public async addMovie(movie: MovieModel): Promise<void> {

        const myFormData = new FormData();
        myFormData.append("title", movie.title);
        myFormData.append("year", movie.year.toString());
        myFormData.append("genre", movie.genre);
        myFormData.append("director", movie.director);
        myFormData.append("description", movie.description);
        myFormData.append("rating", movie.rating.toString());
        myFormData.append("image", movie.image);
        await axios.post(appConfig.moviesUrl, myFormData);
    }

    public async updateMovie(movie: MovieModel): Promise<void> {
       
        const myFormData = new FormData();
        myFormData.append("title", movie.title);
        myFormData.append("year", movie.year.toString());
        myFormData.append("genre", movie.genre);
        myFormData.append("director", movie.director);
        myFormData.append("description", movie.description);
        myFormData.append("rating", movie.rating.toString());
        myFormData.append("image", movie.image);
        await axios.put(`${appConfig.moviesUrl}/${movie.id}`, myFormData)
    }

    public async deleteMovie(movieId: number): Promise<void> {
        await axios.delete(`${appConfig.moviesUrl}/${movieId}`);
    }
}

export const movieService = new MovieService();
