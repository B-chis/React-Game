

export function Button(props) {

    //props.value
    
    

    return (
        <button style={{backgroundColor: props.color}}>
            <p>{props.text}</p>
        </button>
    )
}