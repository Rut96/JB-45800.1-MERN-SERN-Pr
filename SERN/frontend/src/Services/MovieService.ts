import axios from "axios";
import type { MovieModel } from "../Models/MovieModel";
import { appConfig } from "../Utils/AppConfig";
import { store } from "../Redux/Store";
import { movieActions } from "../Redux/MovieSlice";

class MovieService {
    public async getAllMovies(): Promise<MovieModel[]> {

        // If we have movies in global state: 
        if(store.getState().movies.length > 0)return store.getState().movies
        
        // axios // using axios for interceptor to work, because fetch doesn't support interceptors
        const response = await axios.get<MovieModel[]>(appConfig.moviesUrl);
        const movies = response.data;
        // return movies;

        // fetch
        // const response = await fetch(appConfig.moviesUrl);
        // const movies = await response.json() as MovieModel[];
        // return movies;

        // Init movies in global state: 
        const action = movieActions.initMovies(movies);
        store.dispatch(action);

        return movies;
    }

    public async getMovieById(id: number | string): Promise<MovieModel> {

        // If we have that product in global state:
        const globalMovie = store.getState().movies.find(m => m.id == id);
        if (globalMovie) return globalMovie;

        // axios
        const response = await axios.get<MovieModel>(`${appConfig.moviesUrl}/${id}`);
        const movie = response.data;
        return movie;

        // fetch
        // const response = await fetch(`${appConfig.moviesUrl}/${id}`);
        // const movie = await response.json() as MovieModel;
        // return movie;
    }

    public async addMovie(movie: MovieModel): Promise<void> {

        // axios
        // const response = await axios.post(appConfig.moviesUrl, movie);
        // const addedMovie = response.data;
        // return addedMovie;

        // fetch
        // const response = await fetch(appConfig.moviesUrl, {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json"
        //     },  
        //     body: JSON.stringify(movie)
        // });
        // const addedMovie = await response.json() as MovieModel;
        // return addedMovie;


        const myFormData = new FormData();
        myFormData.append("title", movie.title);
        myFormData.append("year", movie.year.toString());
        myFormData.append("genre", movie.genre);
        myFormData.append("director", movie.director);
        myFormData.append("description", movie.description);
        myFormData.append("rating", movie.rating.toString());
        myFormData.append("image", movie.image);
        
        // await axios.post(appConfig.moviesUrl, myFormData);
        
        // await fetch(appConfig.moviesUrl, {
        //     method: "POST",
        //     body: myFormData
        // });

        const response = await axios.post(appConfig.moviesUrl, myFormData);
        const dbMovies = response.data;

        // redux - add movie to global state:
        const action = movieActions.addMovie(dbMovies);
        store.dispatch(action);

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
        
        const response = await axios.put(`${appConfig.moviesUrl}/${movie.id}`, myFormData);
        const updatedMovie = response.data;
        
        // await fetch(`${appConfig.moviesUrl}/${movie.id}`, {
        //     method: "PUT",
        //     body: myFormData
        // });

        // redux - update movie in global state:
        const action = movieActions.updateMovie(updatedMovie);
        store.dispatch(action);
    }

    public async deleteMovie(movieId: number | string): Promise<void> {
        await axios.delete(`${appConfig.moviesUrl}/${movieId}`);

        // Delete movie from global state: 
        const action = movieActions.deleteMovie(movieId);
        store.dispatch(action);
    }
}

export const movieService = new MovieService();
