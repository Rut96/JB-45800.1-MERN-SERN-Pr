/* eslint-disable @typescript-eslint/no-explicit-any */
import { useNavigate, useParams } from "react-router-dom";
import "./UpdateMovie.css";
import type { MovieModel } from "../../../Models/MovieModel";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { movieService } from "../../../Services/MovieService";
import { useSelector } from "react-redux";
import type { AppState } from "../../../Redux/Store";

export function UpdateMovie() {

    const navigate = useNavigate();

    const params = useParams();
    const movieId = +params.movieId;

    const { register, handleSubmit, setValue } = useForm<MovieModel>();

    const [movieImg, setMovieImg] = useState<string>();

    const user = useSelector((state: AppState) => state.user);
    const isAuthorized = user?.roleId === 1;

    useEffect(() => {
        if (!isAuthorized) navigate("/home");
    }, [isAuthorized]);


    useEffect(() => {
        movieService.getMovieById(movieId)
            .then(movie => {
                setValue("title", movie.title);
                setValue("year", movie.year);
                setValue("genre", movie.genre);
                setValue("director", movie.director);
                setValue("description", movie.description);
                setValue("rating", movie.rating);
                // Note: We don't set the image - setValue works for text/number inputs
                setMovieImg(movie.imageName);
            })
            .catch(err => {
                console.log(err.message);
            });
    })

    async function send(movie: MovieModel) {
        try {
            movie.id = movieId;
            movie.image = (movie.image as unknown as FileList)[0];
            await movieService.updateMovie(movie);
            alert("Movie updated successfully!");
            navigate("/movies/details/" + movieId);
        } catch (err: any) {
            console.log(err.message);
        }
    }

    if (!isAuthorized) return null;

    return (
        <div className="UpdateMovie">

            <form onSubmit={handleSubmit(send)}>
                <h2>Update Movie</h2>
                <label>Title</label>
                <input type="text" {...register("title")} />

                <label>Year:</label>
                <input type="number" {...register("year")} />

                <label>Genre:</label>
                <input type="text" {...register("genre")} />

                <label>Director:</label>
                <input type="text" {...register("director")} />

                <label>Description:</label>
                <textarea {...register("description")}></textarea>

                <label>Rating:</label>
                <input type="number" step="0.1" min="0" max="10" {...register("rating")} />

                <label>Image</label>
                {movieImg && <img src={movieImg} alt="current" style={{ width: "200px", marginBottom: "10px" }} />}
                <input type="file" accept="image/" {...register("image")} required />

                <button type="submit">Update Movie</button>
            </form>

        </div>
    );
}
