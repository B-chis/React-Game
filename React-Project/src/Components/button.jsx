
import { useState } from 'react';

export function Button(props) {
   let thingy = Math.floor(Math.random()* 30) + 1;
   let clicks = 0;

    const clicked = (e) => {
        if (clicks = 1) {
            e.target.textContent = thingy;

    }   else if(clicks = 2) {
            e.target.textContent = thingy;
    }   else if(clicks = 3) {
        clicks = 0;
    }
    }
    

    return (
          <button onClick={(e) => clicked(e)}>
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