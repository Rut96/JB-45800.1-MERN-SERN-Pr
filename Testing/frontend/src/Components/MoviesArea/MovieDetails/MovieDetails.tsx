import { useNavigate, useParams } from "react-router-dom";
import "./MovieDetails.css";
import { movieService } from "../../../Services/MovieService";
import { useSelector } from "react-redux";
import type { AppState } from "../../../Redux/Store";


export function MovieDetails() {

    const navigate = useNavigate();

    const params = useParams();
    const movieId = +params.movieId;

    const user = useSelector((state: AppState) => state.user)

    // const [movie, setMovie] = useState<MovieModel>();
    const movie = useSelector((state: AppState) => state.movies.find(m => m.id === movieId));

    const deleteMovie = async () => {
        const sure = window.confirm("Are you sure you want to delete this movie?");
        if (!sure) return;
        try {
            await movieService.deleteMovie(movieId);
            alert("Movie deleted successfully!");
            navigate("/movies");
        } catch (error) {
            console.error("Failed to delete movie:", error);
            alert("Failed to delete movie. Please try again later.");
        }
    }

    return (
        <div className="MovieDetails">
            {movie ? (
                <>
                    <img src={movie.imageName} alt={movie.title} />

                    <div className="info">
                        <h1>{movie.title} ({movie.year})</h1>
                        <p className="genre">{movie.genre}</p>
                        <span className="rating">{movie.rating}</span>
                        <p className="director">Directed by {movie.director}</p>
                        <p className="description">{movie.description}</p>

                        <div className="actions">
                            {user && user.roleId === 1 &&
                                <>
                                    <button className="btn-update" onClick={() => navigate(`/movies/update/${movie.id}`)}>Update</button>
                                    <button className="btn-delete" onClick={deleteMovie}>Delete</button>
                                </>
                            }
                            <button className="btn-back" onClick={() => navigate("/movies")}>&larr; Back</button>
                        </div>
                    </div>
                </>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
}
