import { useEffect, useState } from "react";
import "./Movies.css";
import type { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { MovieCard } from "../../MoviesArea/MovieCard/MovieCard";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { AppState } from "../../../Redux/Store";

export function Movies() {

    const navigate = useNavigate();

    const user = useSelector((state: AppState) => state.user);

    // const [movies, setMovies] = useState<MovieModel[]>([]);
    const movies = useSelector((state: AppState) => state.movies);

    const [filteredMovies, setFilteredMovies] = useState<MovieModel[]>([]);
    const [searchText, setSearchText] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("");
    const [genres, setGenres] = useState<string[]>([]);

    const [favorites, setFavorites] = useState<number[]>(
        JSON.parse(localStorage.getItem("favorites") || "[]")
    );

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites])

    useEffect(() => {
        const fetchMovies = async () => {
            const fetchedMovies = await movieService.getMovies();
            // setMovies(fetchedMovies);
            setFilteredMovies(fetchedMovies);

            const uniqueGenres: string[] = [];
            for (const movie of fetchedMovies) {
                if (!uniqueGenres.includes(movie.genre)) {
                    uniqueGenres.push(movie.genre);
                }
            }
            setGenres(uniqueGenres);
        }
        fetchMovies();
    }, [])



    const handleFilter = () => {
        let filtered = movies;

        if (searchText) {
            filtered = filtered.filter(movie =>
                movie.title.toLowerCase().includes(searchText.toLowerCase())
            );
        }

        if (selectedGenre) {
            filtered = filtered.filter(movie =>
                movie.genre === selectedGenre
            );
        }

        setFilteredMovies(filtered);
    }

    const toggleFavorite = (movieId: number) => {
        if (favorites.includes(movieId)) {
            setFavorites(favorites.filter(id => id !== movieId));
        } else {
            setFavorites([...favorites, movieId]);
        }
    }

    return (
        <div className="MoviesPage">

            <div className="FilterBar">
                <input
                    type="text"
                    placeholder="Search movies..."
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                />
                <select value={selectedGenre} onChange={e => setSelectedGenre(e.target.value)}>
                    <option value="">All Genres</option>
                    {genres.map(genre => (
                        <option key={genre} value={genre}>{genre}</option>
                    ))}
                </select>
                <button onClick={handleFilter}>Filter</button>
            </div>

            {user && user.roleId === 1 &&
                <button className="btn-add" onClick={() => navigate("/movies/add")}>+ Add Movie</button>
            }

            <div className="Movies">
                {movies && filteredMovies.map(movie => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        isFavorite={favorites.includes(movie.id)}
                        toggleFavorite={toggleFavorite}
                    />
                ))}
            </div>

        </div>
    );
}
