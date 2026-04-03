import { useEffect, useState } from "react"

const ReverseCounter = ({timer}) => {

    const [count, setCount] = useState(timer)

    useEffect(() => {
        const interval = setInterval(() => {
            setCount(count => count - 1)
        },1000)

        return () => clearInterval(interval)
    },[])

    return(
        <>
        Reverse Counter
        {count}
        </>
    )

}
export default ReverseCounter