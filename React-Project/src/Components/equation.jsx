// import React, {useRef} from "react";

// function Equation({ value }) {
//     return (
//         <>
//         <div>
//             <label htmlFor="logged"></label>
//             <input id="logged" ref={value} type="text" />
//         </div>
//         </>
//     )
// }




// export default function Equation({ flat, setFlat }) {

//     return (
//         <>
//         <input type="text" value={flat} onChange={(e) => setFlat(e.target.textContent)}/>
//         </>
//     )
// }

// const inputs = (e) => {
//     if (e.target.classList.contains('flat-b')) {
//         setFlat((prev) => prev + e.target.value)
//     }

//     return (
//         <>
//         <div onClick={inputs}>

//         </div>
//         </>
//     )
// }