
import { useState, useRef } from 'react';


export function Button(props) {
console.log("heyyyy");
    const initalThingy = Math.floor(Math.random()* 30) + 1;
   const thingy = useRef(initalThingy);
   const [numOfClicks, setNumOfClicks] = useState(0);
   

   const clicks = (e) => {
    const clicked = (numOfClicks % 3) + 1;
    setNumOfClicks(clicked);

    if (clicked === 1) {
        e.target.textContent = thingy.current;
    } else if (clicked === 2) {
        e.target.textContent += "worked";
    } else if (clicked === 3) {
        e.target.textContent = "hello";
    }
   };
        
   
//     const clicked = (e) => {
//         if (clicked = 1) {
//             e.target.textcontent = thingy;
//         } else if (clicked = 2) {
//             e.target.textcontent = "nah";        
//          }else if (clicked = 3) {
//             clicked = 0;
//         }
//     }
// }}


    return (
          <button onClick={clicks}>
            <p>hello</p>
        </button>
    )
}

{/* => {
            function setIsClicked() {
                if( isClicked === 1) {
                setIsClicked(true);
                } else if (isClicked === 2) {

                } else if (isClicked === 3) {
                setIsClicked(false);
                }
             }
         } */}