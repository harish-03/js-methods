import { useEffect, useState } from "react";
import Button from "../Components/Button";

function Timer() {
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  function playPause() {
    setIsRunning((prev) => !prev);
  }

  function reset() {
    setIsRunning(false);
    setTimer(0);
  }

  function formatTime(time) {
    const hours = Math.floor(time / 3600);
    const mins = Math.floor((time % 3600) / 60);
    const secs = time % 60;

    return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return (
    <>
      <h1>Timer - {timer}</h1>
      <h1>Hours Timer - {formatTime(timer)}</h1>
      <Button onClick={playPause} name={isRunning ? "Pause" : "Play"} />
      <Button onClick={reset} name={"Stop"} />
    </>
  );
}
export default Timer;
