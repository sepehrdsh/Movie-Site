import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const response = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&append_to_response=credits`);
        setMovie(response.data);
      } catch (error) {
        console.log("Error fetching movie details", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen bg-[#0e132c] text-white">Loading...</div>;
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#0e132c] text-white">
        Movie not found
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#0e132c] text-white flex items-center justify-center px-8">

      <div className="flex max-w-6xl gap-10">
        <div><img className="w-87.5 rounded-2xl"
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        </div>

        <div className="flex flex-col justify-center gap-5">
          <h1 className="text-5xl font-bold">{movie.title}</h1>
          <p className="text-xl text-white/60">{movie.release_date.split("-")[0]}</p>
          <div>
            <h2 className="text-xl font-bold mb-2">Cast</h2>
            <p className="text-white/70">{movie.credits.cast.slice(0, 5).map((actor) => actor.name).join(" , ")}</p>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2">Description</h2>
            <p className="max-w-2xl leading-7 text-white/70">{movie.overview}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default MovieDetails;