import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Movies.css";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { MovieCard } from "../../MoviesArea/MovieCard/MovieCard";

export function Movies() {

    const navigate = useNavigate();

    const [movies, setMovies] = useState<MovieModel[]>([]);
    const [filteredMovies, setFilteredMovies] = useState<MovieModel[]>([]);
    const [searchText, setSearchText] = useState<string>("");
    const [selectedGenre, setSelectedGenre] = useState<string>("");

    const [genres, setGenres] = useState<string[]>([]);

    // ============ FAVORITES LOGIC ============
    // const [favorites, setFavorites] = useState<number[]>([]); 
    const [favorites, setFavorites] = useState<number[]>(
        JSON.parse(localStorage.getItem("favorites") || "[]")
    );

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    function toggleFavorite(movieId: number) {
        if (favorites.includes(movieId)) {
            setFavorites(favorites.filter(id => id !== movieId)); // remove
        } else {
            setFavorites([...favorites, movieId]); // add
        }
    }
    // ========================================

    useEffect(() => {
        movieService.getAllMovies()
            .then(movies => {
                setMovies(movies);
                setFilteredMovies(movies);
                // const uniqueGenres = Array.from(new Set(movies.map(m => m.genre)));
                const uniqueGenres: string[] = [];
                for (const movie of movies) {
                    if (!uniqueGenres.includes(movie.genre)) {
                        uniqueGenres.push(movie.genre);
                    }
                }
                setGenres(uniqueGenres);

            })
            .catch(err => alert(err.message));
    }, [])

    function handleFilter() {
        let result = movies;

        if (searchText) {
            result = result.filter(m => m.title.toLowerCase().includes(searchText.toLowerCase()));
        }

        if (selectedGenre) {
            result = result.filter(m => m.genre.toLowerCase() === selectedGenre.toLowerCase());
        }

        setFilteredMovies(result);
    }

    function setInputValue(e: React.ChangeEvent<HTMLInputElement>) {
        setSearchText(e.target.value);
    }

    function setGenreValue(e: React.ChangeEvent<HTMLSelectElement>) {
        setSelectedGenre(e.target.value);
    }



    return (
        <div className="Movies">
            <button className="add-btn" onClick={() => navigate("/movies/add")}>+</button>
            
            {/* filter bar */}
            <div className="filter-bar">
                <input type="text" placeholder="Search..." value={searchText} onChange={setInputValue} />
                <select value={selectedGenre} onChange={setGenreValue}>
                    <option value="">All Genres</option>
                    {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                <button onClick={handleFilter}>Filter</button>
            </div>
            
            {/* movies container */}
            <div className="movies-container">
                {filteredMovies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        isFavorite={favorites.includes(movie.id)}  
                        onToggleFavorite={toggleFavorite} />
                ))}
            </div>
        </div>
    );
}
