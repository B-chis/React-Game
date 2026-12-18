
import { useState } from 'react';

export function Button(props) {
   let thingy = Math.floor(Math.random()* 30) + 1;
   const [clicks, setClicks] = useState(0);

   const clicked = () => {
    setClicks((prevClicks) => prevClicks + 1);
            if(clickNumber > 2) {
        
        const change = () => {
                if (clicks === 0 ) {
                    return e.target.textcontent = "hello";
                } else if (clicks === 1) {
                    return e.target.textcontent = {thingy};
                } else if (clicks === 2) {
                    return e.target.textcontent = {thingy} + "works";
                } else if (clicks === 3) {
                    return 
                }
                
            }
        };
    }
   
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
          <button onClick={(clicked)}>
            <p>{change}</p>
        </button>
    )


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