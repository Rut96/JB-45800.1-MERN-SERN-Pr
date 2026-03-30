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
    const [searchText, setSearchText] = useState<string>("");
    const [selectedGenre, setSelectedGenre] = useState<string>("");
    const [genres, setGenres] = useState<string[]>([]); // это если мы хотим динамически получать жанры из списка фильмов

    // const [favorites, setFavorites] = useState<number[]>([]); // holds an array of favorite movie IDs.
    const [favorites, setFavorites] = useState<number[]>(
        JSON.parse(localStorage.getItem("favorites") || "[]")
    );


    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const movies = await movieService.getAllMovies();
                // setMovies(movies);
                setFilteredMovies(movies);

                // Получение уникальных жанров из списка фильмов
                const uniqueGenres: string[] = [];
                for (const movie of movies) {
                    if (!uniqueGenres.includes(movie.genre)) {
                        uniqueGenres.push(movie.genre);
                    }
                }

                setGenres(uniqueGenres);
            } catch (error) {
                console.error("Error fetching movies:", error);
            }
        };

        fetchMovies();
    }, [])

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    function handleFilter() {
        let result = movies
        if (searchText) {
            result = result.filter(m => m.title.toLowerCase().includes(searchText.toLowerCase()));
        }

        if (selectedGenre) {
            result = result.filter(m => m.genre.toLowerCase() === selectedGenre.toLowerCase());
        }

        setFilteredMovies(result);
    }

    function toggleFavorite(movieId: number | string) {
        
        if (favorites.includes(movieId)) {
            setFavorites(favorites.filter(id => id !== movieId)); // remove
        } else {
            setFavorites([...favorites, movieId]);
        }
    }

    return (
        <div className="Movies">

            <aside className="movies-filters">
                <h3 className="filters-title">Filters</h3>
                <input type="text" placeholder="Search..." value={searchText} onChange={e => setSearchText(e.target.value)} />
                <select value={selectedGenre} onChange={e => setSelectedGenre(e.target.value)}>
                    <option value="">All Genres</option>
                    {genres.map(g => <option key={g} value={g}>{g}</option>)}
                    {/* <option value="action">Action</option>
                    <option value="comedy">Comedy</option>
                    <option value="drama">Drama</option> */}
                </select>
                <button onClick={handleFilter}>Filter</button>
            </aside>

            {user && user.roleId === 1 &&
                <button className="add-btn" onClick={() => navigate("/movies/add")}>+</button>
            }

            <section className="movies-grid">
                {filteredMovies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        isFavorite={favorites.includes(movie.id)}  // true if this movie is in favorites, false otherwise
                        onToggleFavorite={toggleFavorite} />
                ))}
            </section>

        </div>
    );
}
