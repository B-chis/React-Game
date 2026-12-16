
import { useState } from 'react';

export function Button(props) {
   {/* const [isClicked, setIsClicked] = useState(0);
    //props.value
    
    const handleClick = () => {
        setIsClicked(clicks + 1);
    };
*/}
    let thingy = Math.floor(Math.random()* 30) + 1;

    return (
          <button style={{backgroundColor: props.color}}>
            <p>{thingy}</p>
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