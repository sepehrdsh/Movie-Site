import { ArrowBigRightDash } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

function Card() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchMovies = async () => {
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const response = await axios.get(`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&primary_release_date.gte=2026-01-01&primary_release_date.lte=2026-12-31`);
        const movieList = response.data.results;
        setMovies(movieList);
      } catch (error) {
        console.log("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  if (loading) {return <div>Loading...</div>;}

  return (
    <section className="grid grid-cols-1 gap-8 px-5 text-white md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 xl:gap-5 xl:px-8 xl:w-[100%] xl:h-[60%]">
      {movies.map((movie) => (
        <div className="overflow-hidden rounded-2xl border-2 border-white/10 backdrop-blur-sm bg-white/10 transition duration-300 hover:-translate-y-1 hover:border-white/20 pb-80" key={movie.id}>
          <div className="overflow-hidden">
            <img className="xl:w-[100%] xl:h-[290px] " src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="movie-poster" />
            </div>
          <div className="flex flex-col bg-linear-to-t from-transparent to-[#111a38] pt-3 pl-2">
            <div className="flex flex-1"><h3 className="flex-1 pl-0.5 font-semibold leading-6 line-clamp-1 md:text-md">{movie.title}</h3></div>
              <div className="flex items-center gap-0.5 mt-1"> 
               <span className="flex">⭐</span>
               <div className="text-sm md:text-xl text-yellow-400"><span>{Math.floor(movie.vote_average)}</span></div>
               <span className="text-sm -ml-0.5 text-white/60 md:text-xl"> /10 </span>
              </div>
            <div className="text-xl pl-1 mt-1 text-white/60 md:text-md"><span>{movie.release_date.split("-")[0]}</span></div>
          </div>
            <div className="flex pl-1">
              <button className="flex items-center justify-center text-xs  mt-5 rounded-xl bg-[#554EF6] px-14.5 py-2 font-bold transition duration-300 hover:bg-[#625cf7] hover:shadow-[0_0_15px_rgba(85,78,246,0.35)] xl:px-17.5 xl:w-[90%] ">View Movie <ArrowBigRightDash className="pt-1 pl-1" /></button>
            </div>
        </div>
      ))}
    </section>
  );
}
export default Card;