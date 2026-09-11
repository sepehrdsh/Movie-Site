import { Routes, Route, Link } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Product from "./Components/Product";
function App() {
  return (
    <>
      <div className="flex gap-4 p-4">
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Products">Product</Link>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Products" element={<Product />} />
      </Routes>
    </>
  );
}

export default App;
