/* eslint-disable @typescript-eslint/no-explicit-any */
import { useNavigate, useParams } from "react-router-dom";
import "./MovieDetails.css";
import { useEffect, useState } from "react";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";

export function MovieDetails() {

    const navigate = useNavigate();

    const params = useParams();
    const movieId = +params.movieId;

    const [movie, setMovie] = useState<MovieModel>();

    useEffect(() => {
        movieService.getMovieById(movieId)
            .then(movie =>{
                setMovie(movie)
                console.log(movie);
            })
            .catch(err => alert(err.message));
    },[])

    function goToUpdateMovie() {
        navigate("/movies/update/" + movieId);
    }

    async function deleteMovie() {
        try{
            const sure = window.confirm("Are you sure?");
            if(!sure) return; 
            await movieService.deleteMovie(movieId);
            alert("Movie deleted successfully");
            navigate("/movies");
        } catch(err:any) {
            alert(err.message);
        }
    }

    return (
        <div className="MovieDetails">
            {movie ?
            <div className="movie-details-container">
                <img src={movie.imageUrl} alt={movie.title} className="movie-image"/>
                <div className="movie-info">
                    <h2>{movie.title} ({movie.year})</h2>
                    <p><strong>Genre:</strong> {movie.genre}</p>
                    <p><strong>Director:</strong> {movie.director}</p>
                    <p><strong>Description:</strong> {movie.description}</p>
                    <p><strong>Rating:</strong> ⭐ {movie.rating}/10</p>
                    <div className="movie-actions">
                        <button className="update-btn" onClick={goToUpdateMovie}>Update</button>
                        <button className="delete-btn" onClick={deleteMovie}>Delete</button>
                    </div>
                </div>
            </div>
            : <p>Loading...</p>}
        </div>
    );
}
