import { useEffect, useState } from "react";
import "./Home.css";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { MovieCard } from "../../MoviesArea/MovieCard/MovieCard";

export function Home() {

    const [movies, setMovies] = useState<MovieModel[]>([]);

    useEffect(() => {
        movieService.getAllMovies()
            .then(movies => setMovies(movies))
            .catch(err => alert(err.message));
    }, [])

    

    return (
        <div className="Home">
            <div className="gallery">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
            <div className="cta">
                <button>Go To Movies Gallery</button>
            </div>
        </div>
    );
}
