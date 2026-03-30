/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import type { MovieModel } from "../../../Models/MovieModel";
import "./AddMovie.css";
import { movieService } from "../../../Services/MovieService";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import type { AppState } from "../../../Redux/Store";

export function AddMovie() {

    const { register, handleSubmit } = useForm<MovieModel>();

    const navigate = useNavigate();

    const user = useSelector((state: AppState) => state.user);
    const isAuthorized = user?.roleId === 1;

    useEffect(() => {
        if (!isAuthorized) navigate("/home");
    }, [isAuthorized]);

    async function send(movie: MovieModel) {
        try {
            movie.image = (movie.image as unknown as FileList)[0]; // image is of type FileList, we need to get the first file from it
            await movieService.addMovie(movie);
            alert("Movie added successfully!");
            navigate("/movies");
        } catch (err: any) {
            console.log(err.message);
        }
    }

    if (!isAuthorized) return null;

    return (
        <div className="AddMovie">

            <form onSubmit={handleSubmit(send)}>
                <h2>Add New Movie</h2>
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
                <input type="file" accept="image/" {...register("image")} required />

                <button type="submit">Add Movie</button>
            </form>

        </div>
    );
}
