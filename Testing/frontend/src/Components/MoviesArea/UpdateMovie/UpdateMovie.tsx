/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import "./UpdateMovie.css";
import type { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

export function UpdateMovie() {

    const navigate = useNavigate();

    const { register, handleSubmit, setValue } = useForm<MovieModel>();

    const params = useParams();
    const movieId = +params.movieId;


    useEffect(() => {
        movieService.getMovie(movieId)
            .then(fetchedMovie => {
                setValue("title", fetchedMovie.title);
                setValue("genre", fetchedMovie.genre);
                setValue("director", fetchedMovie.director);
                setValue("year", fetchedMovie.year);
                setValue("rating", fetchedMovie.rating);
                setValue("description", fetchedMovie.description);
            })
            .catch(error => {
                console.error("Failed to fetch movie details:", error);
            });
    }, [])

    const send = async (movie: MovieModel) => {
        try {
            movie.id = movieId;
            movie.image = (movie.image as unknown as FileList)[0];
            await movieService.updateMovie(movie);
            alert("Movie updated successfully!");
            navigate("/movies");
        } catch (error: any) {
            console.error("Failed to prepare movie data:", error);
        }
    }

    return (
        <div className="UpdateMovie">

            <form onSubmit={handleSubmit(send)}>
                <h2>Update Movie</h2>

                <label>Title:</label>
                <input type="text" {...register("title")} />

                <label>Genre:</label>
                <input type="text" {...register("genre")} />

                <label>Director:</label>
                <input type="text" {...register("director")} />

                <label>Year:</label>
                <input type="number" {...register("year")} />

                <label>Rating:</label>
                <input type="number" step="0.1" min="0" max="10" {...register("rating")} />

                <label>Description:</label>
                <textarea rows={4} {...register("description")}></textarea>

                <label>Image URL:</label>
                <input type="file" accept="image/" {...register("image")} />

                <button type="submit">Update Movie</button>
            </form>

        </div>
    );
}
