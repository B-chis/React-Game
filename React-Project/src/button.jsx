

export function Button() {

    let thingy = Math.floor(Math.random()* 30) + 1;
    function handleClick() {
        
    }

    return (
        <button onClick={handleClick}>
            <p>{thingy}</p>
        </button>
    )
}