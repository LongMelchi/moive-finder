// src/App.tsx
import type { Movie } from "./types/movie";


function App() {
  const testMovie: Movie = {
    imdbID: 'tt0111161',
    Title: 'The Shawshank Redemption',
    Year: '1994',
    Poster: 'https://via.placeholder.com/300',
    Type: 'movie',    
  };

  return (
    <div>
      <h1>Movie Finder</h1>
      <pre>{JSON.stringify(testMovie, null, 2)}</pre>
    </div>
  );
}


export default App;