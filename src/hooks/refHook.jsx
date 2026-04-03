import React, { useState, useRef, useEffect } from "react";

const RefHook = () => {
    const [text,setText] = useState("");
    const [count,setCount] = useState(0)
    const renderCount = useRef(0)

    useEffect(() => {
        renderCount.current += 1;
        // setCount(count + 1)
    })
    return(
        <>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)}/>
        <h3>Component Rendered {renderCount.current} times with ref</h3>
        <h3>Component rendered {count} times</h3>
        </>
    )
}
export default RefHook