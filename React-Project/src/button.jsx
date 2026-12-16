

export function Button(props) {

    //props.value
    
    let thingy = Math.floor(Math.random()* 30) + 1;

    return (
        <button style={{backgroundColor: props.color}}>
            <p>{thingy}</p>
        </button>
    )
}