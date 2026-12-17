import { Button } from './button'

export function MultiButton() {
    let thingy = Math.floor(Math.random()* 30) + 1;

    return (
        <>
            <div className='buttonGrid'>
                <Button number={thingy} color={"purple"} />
                <Button number={thingy} color={"green"} />
                <Button number={thingy} color={"blue"} />
                <Button number={thingy} color={"red"} />
                <Button number={thingy} color={"purple"} />
                <Button number={thingy} color={"green"} />
                <Button number={thingy} color={"blue"} />
                <Button number={thingy} color={"red"} />
                <Button number={thingy} color={"purple"} />
                <Button number={thingy} color={"green"} />
                <Button number={thingy} color={"blue"} />
                <Button number={thingy} color={"red"} />
                <Button number={thingy} color={"purple"} />
                <Button number={thingy} color={"green"} />
                <Button number={thingy} color={"blue"} />
                <Button number={thingy} color={"red"} />
            </div>
        </>
    )
}