import { Routes, Route, Link } from "react-router-dom";
import Card from "./Components/Card";
function App() {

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
      <Card />
    </>
  );
}

export default App;
