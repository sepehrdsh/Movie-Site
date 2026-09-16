import { Link } from "react-router-dom";

import LogoMovie from "../assets/Images/LogoMovie.png"
import { House } from "lucide-react";
import { Film} from "lucide-react";
import { Clapperboard } from "lucide-react";
import { NotebookTabs } from "lucide-react";
import { Swords } from "lucide-react";
import { Kayak } from "lucide-react";
import { FaceGrinning } from "lucide-react";
import { Cat } from "lucide-react";
import { Drama } from "lucide-react";
import { Balloon } from "lucide-react";
import { Ghost } from "lucide-react";
import { Germ } from "lucide-react";
import { Flame } from "lucide-react";
import { Heart } from "lucide-react";
import crown from "../assets/Images/crown.png";




function SideBar() {
return(
    <section className='flex flex-col  flex-1  bg-[#0e132c] px-10' > 
        <div className="w-50 pt-2 -ml-10 ">
            <img className=" " src={LogoMovie} alt="Logositemovie" />
        </div>
        <div className="-ml-10">
            <Link className="flex pt-5 px-5 font-inter" to="/"  ><House className="mr-3" />Home</Link>
            <span className="flex pt-5 px-5 font-Inter"><Film className="mr-3" />Movies</span>
            <span className="flex pt-5 px-5 font-Inter"><Clapperboard className="mr-3" />Series</span>
            <span className="flex pt-5 px-5 font-Inter"> <Cat className="mr-3" />Anime</span>
            <span className="flex pt-5 px-5 font-Inter"><NotebookTabs className="mr-3" />MyList</span>
        </div>
        <div className="mt-10 pt-8 -mx-5  border-t-1 border-white/10">
            <div>
                <h3 className="font-Inter">Genres</h3>
            </div>
            <div className="flex flex-col">
                <Link to="/Action" className="flex pt-5 pb-5 font-Inter" ><Swords className="mr-2" /> <span>Action</span></Link>
                <Link to="/Adventure" className="flex pb-5 font-Inter"  ><Kayak className="mr-2"  />Adventure</Link>
                <Link to="/Comedy" className="flex pb-5 font-Inter" ><FaceGrinning className="mr-2" />Comedy</Link>
                <Link to="/Drama" className="flex pb-5 font-Inter" ><Drama className="mr-2" />Drama</Link>
                <Link to="/Fantasy" className="flex pb-5 font-Inter" ><Balloon className="mr-2" />Fantasy</Link>
                <Link to="/Horror" className="flex pb-5 font-Inter" ><Ghost className="mr-2" />Horror</Link>
                <Link to="/Sci-Fi" className="flex pb-5 font-Inter" ><Germ className="mr-2" />Sci-Fi</Link>
                <Link to="/Thriller" className="flex pb-5 font-Inter" ><Flame className="mr-2" />Thriller</Link>
                <Link to="/Romance" className="flex pb-5 font-Inter"><Heart className="mr-2" />Romance</Link>
            </div>
        </div>
    <div className=" border-5 border-[#14164A] bg-[#14164A] -mx-5 mt-20 -ml-5 pl-1  rounded-2xl">
         <div>
             <img className="w-[35%] -ml-2" src={crown} alt="crownicone" />
         </div>
         <div className=" leading-5 mb-1 ">
         <p className="font-Interbold  text-white ml-2"> Dicvover <br /> Your Next Favorite <br /> Movie </p>
         <br />
         <h5 className="font-Inter text-sm ml-2 xl:text-xs"> Explore thousends of movies and series, all in one place. </h5>
         </div>
    </div>
    </section>
)
}
export default SideBar;