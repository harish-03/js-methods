import { useEffect, useState } from "react";

function SearchDebounce() {
  const [inputData, setinputData] = useState("");
  const [debounce, setDebounce] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setDebounce(inputData);
    }, 1000);

    return () => clearInterval(timer);
  }, [inputData]);

//   useEffect(() => {
//     if (debounce) {
//       console.log("API Call", debounce);
//       // API Calls
//     }
//   }, [debounce]);   

  return (
    <>
      <input
        type="text"
        value={inputData}
        placeholder="Enter...."
        onChange={(e) => setinputData(e.target.value)}
      />
      <br />
      <h2>Value : {debounce}</h2>
    </>
  );
}

export default SearchDebounce;
