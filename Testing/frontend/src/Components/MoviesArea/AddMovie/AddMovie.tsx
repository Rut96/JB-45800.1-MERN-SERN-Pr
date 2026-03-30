import { useForm } from "react-hook-form";
import "./AddMovie.css";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { useNavigate } from "react-router-dom";
import type { AppState } from "../../../Redux/Store";
import { useSelector } from "react-redux";
import { useEffect } from "react";

export function AddMovie() {

    const navigate = useNavigate();

    const user = useSelector((state: AppState) => state.user)
    const isAuth = user?.roleId === 1

    useEffect(() => {
        if(!isAuth) navigate('/home')
    },[isAuth])

    const {register, handleSubmit} = useForm<MovieModel>();

    const send = async (movie: MovieModel) => {
        movie.image = (movie.image as unknown as FileList)[0];
        console.log(movie);
        await movieService.addMovie(movie);
        alert("Movie added successfully!");
        navigate("/movies");
    }

    if (!isAuth) return null;

    return (
        <div className="AddMovie">

			<form onSubmit={handleSubmit(send)}>
                <h2>Add Movie</h2>

                <label>Title:</label>
                <input type="text" {...register("title")}/>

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

                <button type="submit">Add Movie</button>
            </form>

        </div>
    );
}
