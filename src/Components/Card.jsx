import { useEffect, useState } from "react";
import axios from "axios";

function Card() {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const apiKey = import.meta.env.VITE_WATCHMODE_API_KEY;
        const response = await axios.get(`https://api.watchmode.com/v1/list-titles/?types=movie&sort_by=release_date_desc&limit=50&apiKey=${apiKey}`);
        const movieList = response.data.titles;
        const movieDetails = [];
        for (const movie of movieList) {
          try{
            const response = await axios.get(`https://api.watchmode.com/v1/title/${movie.id}/details/?apiKey=${apiKey}`);
          
          movieDetails.push({
            id: movie.id,
            title: response.data.title,
            poster: response.data.poster,
            release_date: response.data.release_date,
            user_rating: response.data.user_rating,
            genre_names: response.data.genre_names,
            description: response.data.plot_overview
          });
        } catch (error) {
          console.log(`Could not fetch movie ${movie.id}`, error);
        }
        }
        setMovies(movieDetails);
      } catch (error) {
        console.log("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {movies.map(movie => (
        <div key={movie.id}>
          <div>
            <a>
              <img src={movie.poster} alt="movie-poster" />
            </a>
          </div>
          <div>
            <h3>{movie.title}</h3>
          </div>
          <div>
            <span>{movie.user_rating}</span>
          </div>
          <div>
            <span>{movie.release_date}</span>
          </div>
          <div>
            <button>
              view movie ➤
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;