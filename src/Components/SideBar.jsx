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
    <section className='flex flex-col flex-1' > 
        <div className="flex pl-1 pt-2 ">
            <img className="w-[80%]" src={LogoMovie} alt="Logositemovie" />
        </div>
        <div>
            <span className="flex pt-5 px-5"><House className="mr-3" />Home</span>
            <span className="flex pt-5 px-5"><Film className="mr-3" />Movies</span>
            <span className="flex pt-5 px-5"><Clapperboard className="mr-3" />Series</span>
            <span className="flex pt-5 px-5"> <Cat className="mr-3" />Anime</span>
            <span className="flex pt-5 px-5"><NotebookTabs className="mr-3" />MyList</span>
        </div>
        <div className="mt-10 mx-5 pt-8 border-t border-white/10 ">
            <div>
                <h3>Genres</h3>
            </div>
            <div className="flex flex-col">
                <Link to="/Action" className="flex pt-5 pb-5 " ><Swords /> <span>Action</span></Link>
                <Link to="/Adventure" className="flex pb-5 "  ><Kayak  />Adventure</Link>
                <Link to="/Comedy" className="flex pb-5" ><FaceGrinning />Comedy</Link>
                <Link to="/Drama" className="flex pb-5" ><Drama />Drama</Link>
                <Link to="/Fantasy" className="flex pb-5" ><Balloon />Fantasy</Link>
                <Link to="/Horror" className="flex pb-5" ><Ghost />Horror</Link>
                <Link to="/Sci-Fi" className="flex pb-5" ><Germ />Sci-Fi</Link>
                <Link to="/Thriller" className="flex pb-5" ><Flame />Thriller</Link>
                <Link to="/Romance" className="flex pb-5"><Heart />Romance</Link>
            </div>
        </div>
    <div className="px-6 border-2 border-[#14164A] bg-[#14164A] mt-20 mx-5 rounded-2xl">
         <div className="">
             <img className="w-[35%] -ml-4" src={crown} alt="crownicone" />
         </div>
         <div className="-mx-2 leading-5 mb-1">
         <p> Dicvover <br /> Your Next Favorite <br /> Movie </p>
         <br />
         <h5> Explore thousends of movies and series, all in one place. </h5>
         </div>
    </div>
    </section>
)
}
export default SideBar;