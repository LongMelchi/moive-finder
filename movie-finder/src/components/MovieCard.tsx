import type { Movie } from '../types/movie';
import { Link } from 'react-router-dom';

// 定义了 MovieCard 组件的 props 类型：需要一个 movie 属性，类型是 Movie
interface MovieCardProps {
  movie: Movie;
}

// React.FC<MovieCardProps>这是一个React函数组件(Function Component)它接收的props类型是 MovieCardProps
// ({ movie }) 中的大括号就是解构赋值（Destructuring）的语法
// ({ movie }) 等价于：从传入的props对象中，直接拆出movie这个属性 。
const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div>
      <Link to={`/movies/${movie.imdbID}`}>
        <img
          src={movie.Poster}
          alt={movie.Title}
          style={{ width: '200px', height: '300px', objectFit: 'cover' }}
        />
        <p>{movie.Title}</p>
        <p>{movie.Year}</p>
      </Link>
    </div>
  );
};

export default MovieCard;