
import { Link } from "react-router";

function GenresPage({ movies }) {
  const firstMovies = movies.filter(movie =>
  movies.find(other => other.genre === movie.genre) === movie
);
const genres = firstMovies.map(movie => movie.genre);
  return (
    <>
  <section className="page__intro">
    <h1>ז'אנרים</h1>
    <p>בחרו ז'אנר וראו את כל הסרטים שלו.</p>
  </section>

  <div className="genres-grid">
   {genres.map(genre => {
  const count = movies.filter(movie => movie.genre === genre).length;
  return (
    <Link className="genre-tile" key={genre} to={`/genres/${genre}`}>
      <span className="genre-tile__name">{genre}</span>
      <span className="genre-tile__count">{count} סרטים</span>
      <span>
        {count === 1 ? (
        <span className="genre-tile__count">סרט אחד</span>
        ) : (
        <span className="genre-tile__count">{count} סרטים</span>
        )}

      </span>
    </Link>
  );
})}
  </div>
</>
  );
}

export default GenresPage;