import { Routes, Route } from "react-router-dom";
import Card from "./Components/Card";
import MovieDetails from"./Components/MovieDetails";
import MainLayout from "./Layouts/MainLayout";

function App() {

  return (
    <main className="flex bg-[#0e132c] text-white/70">
      <div className=" flex-col flex-5 border-l-2 border-white/10 backdrop-blur-sm bg-[#090D1A]">
      <Routes>
        <Route element={<MainLayout />}>
        <Route path="/" element={<Card />} />
        <Route path="/:genre" element={<Card />} />
        </Route>
        <Route path="/movie/:id" element={<MovieDetails />}/>
      </Routes>
      </div>
    </main>
  );
}

export default App;
