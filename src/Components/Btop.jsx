// import { useEffect, useState } from "react";
// import { CircleArrowUp } from "lucide-react";

// function Btop () {

//     const [ ShowGoTop , setShowGoTop] = useState(false);
//     const [position , setPosition] = useState();
//     const [handleVisibleButton , setHandleVisibleButton] = useState;
//     const handleButton = () => {
//         const postition = window.pageYOffset;
//         setScrollPosition(position);

//         if(scrollPosition > 500) {
//             return setShowGoTop("goTop");
//         } else if (scrollPosition < 500) {
//             return setShowGoTop ("goTopHidden");
//         }
//     };

// useEffect (()=>{
//     window.addEventListener("scroll" , handleVisibleButton)
// },[])
//     return(
//         <button onClick={setTotop}><CircleArrowUp /></button>

//     )
// }
// export default Btop;