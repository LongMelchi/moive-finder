import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import type { MovieDetails as MovieDetailsType } from '../types/movie';

const ShowMovie = () => {

    // 从 URL 中获取 id 参数，泛型指定类型
    const { id } = useParams<{ id: string }>();
    const [movie, setMovie] = useState<MovieDetailsType | null>(null);
    const [error, setError] = useState('');

    // id 变化时重新请求电影详情（依赖数组）
    useEffect(() => {
        const fetchMovieDetails = async () => {
            try{
                const response = await axios.get(
                    `https://www.omdbapi.com/?apikey=5228c784&i=${id}`
                );
                if(response.data.Response === 'True'){
                    setMovie(response.data);
                }else{
                    setError('Movie not found');
                }
            } catch(err){
                setError('Failed to fetch movie details');
                console.log(err);                
            }
        };
        fetchMovieDetails();
    },[id]);
    
    if(error){
        return <p style={{ color: 'red' }}>{error}</p>;
    }

    return (
        <div>
            <Link to="/">&larr; Back to Search</Link>
            {movie ? (
                <div>
                    <img
                        src={movie.Poster}
                        alt={movie.Title}
                        style={{ width: '300px' }}
                    />
                    <h1>{movie.Title}</h1>
                    <p><strong>Released:</strong> {movie.Released}</p>
                    <p><strong>Genre:</strong> {movie.Genre}</p>
                    <p><strong>Director:</strong> {movie.Director}</p>
                    <p><strong>Actors:</strong> {movie.Actors}</p>
                    <p><strong>Runtime:</strong> {movie.Runtime}</p>
                    <p><strong>Plot:</strong> {movie.Plot}</p>  
                </div>
            ) : (<p>Loading movie details...</p>)}
    </div>
    );
};

export default ShowMovie;