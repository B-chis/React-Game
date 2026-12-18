import { Button } from './button'



export function MultiButton() {
    let thingy = Math.floor(Math.random()* 30) + 1;

        const buttons = [
                <Button number={thingy}  />,
                <Button number={thingy} />,
                <Button number={thingy}  />,
                <Button number={thingy} />,
                <Button number={thingy} />,
                <Button number={thingy} />,
                <Button number={thingy}  />,
                <Button number={thingy} />,
                <Button number={thingy}  />,
                <Button number={thingy}  />,
                <Button number={thingy} />,
                <Button number={thingy}  />,
                <Button number={thingy} />,
                <Button number={thingy} />,
                <Button number={thingy} />,
                <Button number={thingy} />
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