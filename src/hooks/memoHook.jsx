import React, { useMemo, useState } from "react";

const MemoHook = () => {
  const [text, setText] = useState("");
  const [count, setCount] = useState(0);

//   const double = slowCount(count) // Without useMemo

  const double = useMemo(() => {  // with useMemo
    return slowCount(count)
  },[count])

  return (
    <>
      <input
        type="text"
        value={text}
        placeholder="Enter something...."
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={(e) => setCount(count + 1)}>Count : {count}</button>
      <h3>Double: {double}</h3>
    </>
  );
};

const slowCount = (num) => {
    console.log('calculating.....');
    return num * 3
}

export default MemoHook;
