import { useForm } from "react-hook-form";
import "./AddMovie.css";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";

export function AddMovie() {

    const { register, handleSubmit } = useForm<MovieModel>();

    async function send(movie: MovieModel) {
        try{
            movie.image = (movie.image as unknown as FileList)[0]; 
            await movieService.addMovie(movie);
            alert("Movie added successfully!");
        }catch(err: any){
            console.log(err.response.data);
        }
    }

    return (
        <div className="AddMovie">

            <form onSubmit={handleSubmit(send)}>
                <h2>Add New Movie</h2>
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
                <input type="file" accept="image/" {...register("image")} required />

                <button type="submit">Add Movie</button>
            </form>

        </div>
    );
}
