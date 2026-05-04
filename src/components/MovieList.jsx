// src/components/Movie.jsx
export default function Movie({ title, director, year, rating }) {
  return (
    <div className="movie-item">
      <h3>{title} ({year})</h3>
      <p>Director: {director}</p>
      <p>Rating: {rating}/5</p>
    </div>
  );
}

// src/components/MovieList.jsx
import Movie from './Movie';

export default function MovieList({ movies }) {
  return (
    <div>
      {movies.map((movie) => (
        <Movie 
          [cite_start]key={movie.id} // Important: Key prop [cite: 322]
          title={movie.title}
          director={movie.director}
          year={movie.year}
          rating={movie.rating}
        />
      ))}
    </div>
  );
}