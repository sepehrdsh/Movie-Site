import { useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Card from "./Components/Card";
function App() {
  useEffect(() => {
    fetch(
      "",
    )
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
      });
  }, []);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_WATCHMODE_API_KEY;

    fetch(
      `https://api.watchmode.com/v1/title/1651770/details/?apiKey=${apiKey}`,
    )
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
      });
  }, []);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_WATCHMODE_API_KEY;
    fetch(
      `https://api.watchmode.com/v1/list-titles/?types=movie&sort_by=release_date_desc&limit=50&apiKey=${apiKey}`,
    )
      .then((response) => response.json())
      .then((data) => {
        console.log(data.titles);
      });
  }, []);

  return (
    <>
      <nav className="flex gap-10 ">
        <Link to="/">ALL Genre</Link>
        <Link to="/Action">Action</Link>
        <Link to="/Drama">Drama</Link>
        <Link to="/Horror">Horror</Link>
        <Link to="/Food">Food</Link>
        <Link to="/Comedy">Comedy</Link>
      </nav>
      <Routes>
        <Route path="/:MovieId" element={<Card />} />
      </Routes>
    </>
  );
}

export default App;
