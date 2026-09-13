import { useEffect , useState } from "react";
import axios from "axios";

function Card() {

  const [movies , setMovies] = useState([]);
  const [loading , setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try{
        const apiKey = import.meta.env.VITE_WATCHMODE_API_KEY;
        const response = await axios.get(`https://api.watchmode.com/v1/list-titles/?types=movie&sort_by=release_date_desc&limit=50&apiKey=${apiKey}`)
        setMovies(response.data.titles);
      } catch (error) {
        console.log('Error fetching data' , error);
      } finally {
        setLoading(false)
      }
    }; 
    fetchMovies();
  } , []);
    useEffect(() => {
    const fetchMovies = async () => {
      try{
        const apiKey = import.meta.env.VITE_WATCHMODE_API_KEY;
        const response = await axios.get(`https://api.watchmode.com/v1/list-titles/?types=movie&sort_by=release_date_desc&limit=50&apiKey=${apiKey}`)
        setMovies(response.data.titles);
      } catch (error) {
        console.log('Error fetching data' , error);
      } finally {
        setLoading(false)
      }
    }; 
    fetchMovies();
  } , []);
  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
    {movies.map(movie => (
      <div key={movie.id}>
        <div>
          <a><img src={movie.poster} alt="movie-poster" /></a></div>
        <div>
          <h3>{movie.title}</h3></div>
        <div>
          <span>{movie.rating}</span></div>
        <div>
          <span>{movie.year}</span></div>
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