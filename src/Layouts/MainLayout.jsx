import { Outlet } from "react-router-dom";
import SideBar from "../Components/SideBar";
import TopSection from "../Components/TopSection";

function MainLayout() {
  return (
    <main className="flex bg-[#090D1A]">
      <SideBar />
      <div>
        <TopSection />
        <Outlet />
      </div>
    </main>
  );
}
export default MainLayout;
