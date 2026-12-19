import React from "react";

export default function target() {
 let target = Math.floor(Math.random()* 100) + 1;

    return(
        <>
        <p>: {target}</p>
        </>
    )
}