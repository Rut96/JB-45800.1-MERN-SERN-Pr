import { useNavigate } from "react-router-dom";
import { MovieModel } from "../../../Models/MovieModel";
import "./MovieCard.css";

type MovieCardProps = {
    movie: MovieModel;
    isFavorite?: boolean;
    onToggleFavorite?: (movieId: number) => void;
}

export function MovieCard(props: MovieCardProps) {

    const navigate = useNavigate();

    function goToDetails() {
        navigate(`/movies/details/` + props.movie.id);
    }

    function toggleFav() {
        props.onToggleFavorite(props.movie.id);
    }

    return (
        <div className="MovieCard">
            <img src={props.movie.imageUrl} alt={props.movie.title} />
            <div className="card-body">
                <h3>{props.movie.title}</h3>
                <span className="year">{props.movie.year}</span>
                <p className="genre">{props.movie.genre}</p>
                <p className="director">Director: {props.movie.director}</p>
                <p className="description">{props.movie.description}</p>
                <span className="rating">⭐ {props.movie.rating}/10</span>
                {props.onToggleFavorite && <>
                    <button onClick={goToDetails} >See Details</button>
                    <button onClick={toggleFav}>
                        {props.isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                    </button>
                </>}
            </div>
        </div>
    );
}
