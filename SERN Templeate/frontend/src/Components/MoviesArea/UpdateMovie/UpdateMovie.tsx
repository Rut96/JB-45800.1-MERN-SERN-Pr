import { useNavigate, useParams } from "react-router-dom";
import "./UpdateMovie.css";
import { useForm } from "react-hook-form";
import { MovieModel } from "../../../Models/MovieModel";
import { useEffect, useState } from "react";
import { movieService } from "../../../Services/MovieService";

export function UpdateMovie() {

    const params = useParams();
    const movieId = +params.movieId;
    const navigate = useNavigate();

    const { register, handleSubmit, setValue } = useForm<MovieModel>();

    const [movie,setMovie] = useState<MovieModel>();

    useEffect(() => {
        movieService.getMovieById(movieId)
            .then(movie => {
                setValue("title", movie.title);
                setValue("year", movie.year);
                setValue("genre", movie.genre);
                setValue("director", movie.director);
                setValue("description", movie.description);
                setValue("rating", movie.rating);
                setMovie(movie)
            })
            .catch(err => {
                console.log(err.message);
            });
    })

    async function send(movie: MovieModel) {
        try{
            movie.id = movieId;
            movie.image = (movie.image as unknown as FileList)[0];
            await movieService.updateMovie(movie);
            navigate("/movies/details/" + movieId);
        }catch(err: any){
            console.log(err.response.data);
        }
    }

    return (
        <div className="UpdateMovie">

            <form onSubmit={handleSubmit(send)}>
                <h2>Update Movie</h2>
                <label>Title:</label>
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
                {movie && <img src={movie.imageUrl} alt={movie.title} />}
                <input type="file" accept="image/" {...register("image")} required />

                <button type="submit">Update Movie</button>
            </form>

        </div>
    );
}
