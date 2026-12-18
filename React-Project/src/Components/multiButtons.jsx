import { Button } from './button'



export function MultiButton() {
    let thingy = Math.floor(Math.random()* 30) + 1;

        const buttons = [
                <Button number={thingy} color={"purple"} />,
                <Button number={thingy} color={"green"} />,
                <Button number={thingy} color={"blue"} />,
                <Button number={thingy} color={"red"} />,
                <Button number={thingy} color={"purple"} />,
                <Button number={thingy} color={"green"} />,
                <Button number={thingy} color={"blue"} />,
                <Button number={thingy} color={"red"} />,
                <Button number={thingy} color={"purple"} />,
                <Button number={thingy} color={"green"} />,
                <Button number={thingy} color={"blue"} />,
                <Button number={thingy} color={"red"} />,
                <Button number={thingy} color={"purple"} />,
                <Button number={thingy} color={"green"} />,
                <Button number={thingy} color={"blue"} />,
                <Button number={thingy} color={"red"} />
                ];

    
    return (
        <>
            <div className="buttonGrid">
                    {buttons.map((b, i) => (
                    <p className='buttonGrid'>{b}</p>
                ))}
                    
            </div>
        </>
    )
}