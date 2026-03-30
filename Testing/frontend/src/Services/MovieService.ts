import axios from "axios";
import type { MovieModel } from "../Models/MovieModel";
import { appConfig } from "../Utils/AppConfig";
import { store } from "../Redux/Store";
import { movieActions } from "../Redux/MovieSlice";

class MovieService {

    public async getMovies(): Promise<MovieModel[]> {

        if(store.getState().movies.length > 0) return store.getState().movies;

        // const response = await fetch(appConfig.movieUrl);
        // const movies = await response.json() as MovieModel[];
        // return movies;

        // axios
        const response = await axios.get(appConfig.movieUrl);

        const action = movieActions.initMovies(response.data);
        store.dispatch(action);

        return response.data;
    }

    public async getMovie(id: number): Promise<MovieModel> {
        // const response = await fetch(`${appConfig.movieUrl}/${id}`);
        // const movie = await response.json() as MovieModel;
        // return movie;

        // axios
        const response = await axios.get(`${appConfig.movieUrl}/${id}`);
        return response.data;
    }

    public async addMovie(movie: MovieModel): Promise<MovieModel> {
        // const response = await fetch(appConfig.movieUrl, {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json"
        //     },
        //     body: JSON.stringify(movie)
        // });

        // const addedMovie = await response.json() as MovieModel;
        // return addedMovie;

        // const response = await axios.post(appConfig.movieUrl, movie)
        // const addedMovie = response.data;
        // return addedMovie;

        const myFormData = new FormData();
        myFormData.append("title", movie.title);
        myFormData.append("year", movie.year.toString());
        myFormData.append("genre", movie.genre);
        myFormData.append("director", movie.director);
        myFormData.append("rating", movie.rating.toString());
        myFormData.append("description", movie.description);
        myFormData.append("image", movie.image);

        const response = await axios.post(appConfig.movieUrl, myFormData);

        const action = movieActions.addMovie(response.data);
        store.dispatch(action);

        return response.data;

    }

    public async updateMovie(movie: MovieModel): Promise<MovieModel> {
        const myFormData = new FormData();
        myFormData.append("title", movie.title);
        myFormData.append("year", movie.year.toString());
        myFormData.append("genre", movie.genre);
        myFormData.append("director", movie.director);
        myFormData.append("rating", movie.rating.toString());
        myFormData.append("description", movie.description);
        myFormData.append("image", movie.image);

        const response = await axios.put(`${appConfig.movieUrl}/${movie.id}`, myFormData);

        const action = movieActions.updateMovie(response.data);
        store.dispatch(action);

        return response.data;
    }

    public async deleteMovie(id: number): Promise<void> {
        await axios.delete(`${appConfig.movieUrl}/${id}`);

        const action = movieActions.deleteMovie(id);
        store.dispatch(action);
    }

}

export const movieService = new MovieService();
