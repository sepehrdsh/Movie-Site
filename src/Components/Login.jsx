// import React from "react";
import { useContext } from "react";
import { useState } from "react";
import { Link, useNavigate} from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { AppContext } from "../App";

function Login() {

    const { isLogin , setIsLogin , username , setUsername } = useContext(AppContext);
    const navigate = useNavigate();

  const [inputUsername, setInputUsername] = useState("");
  const [inputPassword, setInputPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

  if (!inputUsername || !inputPassword) {
    setErrorMessage("please enter your username or password");
    return;
  }

  if(inputUsername === "Admin"  && inputPassword === "123456") {
    setIsLogin(true);
    setUsername(inputUsername);
    localStorage.setItem("isLogin" , "true");
    localStorage.setItem("username" , inputUsername);
    setErrorMessage("");
    navigate("/");
  } else {
    setErrorMessage("Wrong username or password");
  }
};
  const handleLogout = () => {
    setIsLogin(false);
    setUsername("");
    localStorage.removeItem("isLogin");
    localStorage.removeItem("username");
  };


  return (
    <section className="w-full h-screen  bg-[#0e132c] text-white/70 ">
        <header className=" w-full h-[10%] pt-5 justify-center flex bg-[#141B2D]">
            <div className="flex gap-120 justify-between">
                <div className="flex  gap-10">
                <Link to="/"> Home </Link>
                <Link to="/">Movie</Link>
                <button onClick={handleLogout} className="pb-4 hover:cursor-pointer hover:bg-transparent" type="button">Exit</button>
                </div>
                <div>{isLogin ? <span>{username}</span> : <button  className="bg-[#D7293C] py-1 px-1 -mt-1 rounded-sm text-white font-Inter" type="button">Username</button>}</div>
            </div>

        </header>
        <form onSubmit={handleLogin} className="w-[22%] h-[50%] mt-30 p-8 -m-10 flex flex-col rounded-2xl justify-self-center items-center border-2 border-white/10 backdrop-blur-sm bg-white/10">
                <div className="flex justify-center">
                        <h3 className="font-bold text-xl">Login</h3>
                        </div>
                        <div className="pt-2 pr-14 flex justify-center items-center">
                            <h5 className="-mb-5 pr-30 font-Interbold">Username</h5>
                        </div>
                    <div className="pt-5 pr-14 pb-5">
                        <input className="border border-white/20 bg-transparent text-white px-2" type="text" value={inputUsername} onChange={(e) => setInputUsername(e.target.value)} />
                        </div>
                        <div className="pr-14 ">
                            <h5 className="-mb-5 pr-30 font-Interbold">Password</h5>
                        </div> 
                        <div className="pt-5 pr-7 flex items-center gap-2">
                        <input className="border border-white/20 bg-transparent text-white px-2 " type={showPassword ? "text" : "password"} value={inputPassword} onChange={(e) => setInputPassword(e.target.value)} />
                        <span onClick={() => setShowPassword((prev) => !prev)} className="cursor-pointer">
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </span>
                    </div>

                    {errorMessage && <p className="text-red-400 text-sm pt-3">{errorMessage}</p>}

                    <div className="flex justify-center items-center pt-10 ">
                        <button onClick={() =>setIsLogin(true) } className="hover:bg-transparent cursor-pointer font-semibold bg-[#D7293C] px-6 text-white py-1 rounded-sm" type="submit">Login</button>
                </div>

        </form>

    </section>
  )
};
export default Login;
