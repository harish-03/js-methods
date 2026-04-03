import React, { useState } from "react";

const Dupe = () => {
  const [letter, setLetters] = useState("Doomsomedaay");
  const [dupe, setDupe] = useState([]);
  const removeDuplicated = (word) => {
    const counts = {};
    const duplicates = [];

    const normalizeWords = word.toLowerCase();
    for (let char of normalizeWords) {
      if (/[a-z]/.test(char)) {
        counts[char] = (counts[char] || 0) + 1;
      }
    }
    for (let char in counts) {
      if (counts[char] > 1) {
        duplicates.push(char);
        setDupe(duplicates)
      }
    }
    return duplicates;
  };
  return (
    <div>
      <h2>
        Duplicate values of <strong>{letter}</strong>
      </h2>
      <button onClick={() => removeDuplicated(letter)}>Click to change</button>
      <h3>{dupe}</h3>
    </div>
  );
};
export default Dupe;
