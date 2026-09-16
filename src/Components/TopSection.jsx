import { Search } from "lucide-react";


function TopSection() {
    

    return(
        <section className="flex px-5 flex-col pt-4 px-15">
            <div className="flex px-5 justify-self-center border border-2 border-white/10 backdrop-blur-sm rounded-3xl py-3  bg-[#141B2D]">
            <Search />
            <input className="pl-1 w-[40%] font-Inter" type="text" placeholder="Search for Movies,Series,Anime..." />
            </div>

            <div className="pt-10  ">
                <h1 className="font-semibold text-[#555FE5] font-Interbold tracking-wider text-xl"> MOVIES </h1>
                <h3 className="pt-3 font-extrabold text-white text-5xl font-Interbold"> Latest Movies </h3>
                <p className="pt-3 pb-8  font-Inter text-white"> Discover the Newest and Most Exciting movies, all in one place. </p>
            </div>
        </section>

    )
}

export default TopSection;