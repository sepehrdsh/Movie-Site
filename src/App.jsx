import { Routes, Route } from "react-router-dom";
import Card from "./Components/Card";
import SideBar from "./Components/SideBar";
import TopSection from "./Components/TopSection";
import Single from "./Components/Single";

function App() {

  return (
    <main className="flex bg-[#0e132c] text-white/70">
      <SideBar />
      <div className="flex flex-col flex-5 border-l-2 border-white/10 backdrop-blur-sm bg-[#090D1A]">
      <TopSection />
      <Routes>
        <Route path="/" element={<Card />} />
        <Route path="/:genre" element={<Card />} />
          <Route path="/:genre/:single" element={<Single/>} />
        <Route/>
      </Routes>
      </div>
    </main>
  );
}

export default App;
