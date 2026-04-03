import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount } from "./multiSlice";
import { useState } from "react";

const RtkCounter = () => {
  const [number, setNumber] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const actions = {increment,decrement,incrementByAmount};

  const handleDispatch = (name,payload) => {
    const actionCreator = actions[name]
    if(actionCreator !== undefined) dispatch(actionCreator(payload))
        else dispatch(actionCreator())
  }
  return (
    <div>
      Count:{count}
      <button onClick={() => handleDispatch('increment')}>+</button>
      <button onClick={() => handleDispatch('decrement')}>-</button>
      <button onClick={() => handleDispatch('incrementByAmount',number)}>
        Increment by Number
      </button>
      <input
        type="number"
        placeholder="Enter Number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
    </div>
  );
};

export default RtkCounter;
