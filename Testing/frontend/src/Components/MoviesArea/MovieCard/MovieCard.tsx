import type { MovieModel } from "../../../Models/MovieModel";
import "./MovieCard.css";
import { useNavigate } from "react-router-dom";

type MovieCardProps = {
    movie: MovieModel;
    isFavorite: boolean;
    toggleFavorite: (movieId: number) => void;
}

export function MovieCard({ movie, isFavorite, toggleFavorite }: MovieCardProps) {

    const navigate = useNavigate();
    
    function toggleFav() {
        toggleFavorite(movie.id);
    }

    return (
        <div className="MovieCard">
            <img src={movie.imageName} alt={movie.title} />

            <span className="MovieCard__rating">{movie.rating}</span>

            <div className="MovieCard__overlay">
                <h2 className="MovieCard__title">{movie.title} <span>({movie.year})</span></h2>
                <p className="MovieCard__genre">{movie.genre}</p>
            </div>

            <div className="MovieCard__details">
                <p className="MovieCard__director">Directed by {movie.director}</p>
                <p className="MovieCard__description">{movie.description}</p>
                <button className={`MovieCard__fav ${isFavorite ? "MovieCard__fav--active" : ""}`} onClick={toggleFav}>
                    {isFavorite ? "★ Favorited" : "☆ Favorite"}
                </button>
                <button className="MovieCard__cta" onClick={() => navigate("/movies/" + movie.id)}>Details</button>
            </div>
        </div>
    );
}
