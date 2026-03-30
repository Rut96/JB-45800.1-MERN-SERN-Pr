import { useNavigate } from "react-router-dom";
import type { MovieModel } from "../../../Models/MovieModel";
import "./MovieCard.css";

type MovieCardProps = {
    movie: MovieModel;
    isFavorite: boolean;
    onToggleFavorite: (movieId: number | string) => void;
}

export function MovieCard(props: MovieCardProps) {

    const { movie } = props;

    const navigate = useNavigate();

    const ratingColor =
        movie.rating >= 8 ? "rating-gold" :
            movie.rating >= 6 ? "rating-green" :
                movie.rating >= 4 ? "rating-mid" : "rating-low";

    function goToDetails() {
        navigate(`/movies/details/${movie.id}`);
    }

    function toggleFav() { 
        props.onToggleFavorite(props.movie.id);
    }


    return (
        <div className="MovieCard">

            <div className="card-poster">
                <img src={movie.imageName} alt={movie.title} />
                <div className="card-overlay" />
                <span className={`card-rating ${ratingColor}`}>{movie.rating}</span>
                <span className="card-genre">{movie.genre}</span>
            </div>

            <div className="card-info">
                <h3 className="card-title">{movie.title}</h3>
                <span className="card-year">{movie.year}</span>
                <p className="card-director">Directed by <em>{movie.director}</em></p>
                <p className="card-description">{movie.description}</p>
            </div>
            <button onClick={toggleFav}>
                {props.isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            </button>

            <button onClick={goToDetails}>See Details</button>

        </div>
    );
}
