import { useState } from 'react';
import axios from 'axios';
import MovieCard from './MovieCard';
import type { Movie } from '../types/movie';

const SearchMovie = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [movies, setMovies] = useState<Movie[]>([]);
    const [error, setError] = useState('');

    const fetchMovies = async () => {
        try {
            const response = await axios.get(
                `https://www.omdbapi.com/?apikey=5228c784&s=${searchTerm}`
            );
            if(response.data.Response === 'True'){
                setMovies(response.data.Search);
                setError('');                
            }else{
                setMovies([]);
                setError('No movies found!');                
            }
        }catch(err){
            setError('Failed to fetch movies');
            console.log(err);            
        }
    };

    return(
        <div>
            <h1>Movie Search</h1>
            <div>
                <input
                    type="text"
                    placeholder="Search Movies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button onClick={fetchMovies}>Search</button>
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {movies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                ))}
            </div>
        </div>
    );
}

export default SearchMovie;