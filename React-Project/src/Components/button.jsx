
import { useState, useRef } from 'react';


export function Button(props) {
    const initalThingy = Math.floor(Math.random()* 30) + 1;
    const thingy = useRef(initalThingy);
    const [numOfClicks, setNumOfClicks] = useState(0);
    const [flat, setFlat] = useState(false);
   

   const clicks = (e) => {
    const clicked = (numOfClicks % 3) + 1;
    setNumOfClicks(clicked);

    if (clicked === 1) {
        e.target.textContent = thingy.current;
        setFlat(false);
    } else if (clicked === 2) {
        e.target.textContent = thingy.current;
        setFlat(true);
    } else if (clicked === 3) {
        e.target.textContent = "hello";
        setFlat(false);
    }
   };
        
   

    return (
          <button onClick={clicks} className={flat ? 'flat-b' : 'button'}>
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