// src/App.js
import React, { useState, useRef, useEffect } from "react";
import "./App.css";

export default function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const handleStart = () => {
    if (!isRunning) {
      setIsRunning(true);
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }
  };

  const handleStop = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
  };

  const handleReset = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(milliseconds).padStart(2, "0")}`;
  };

  return (
    <div className="container">
      <h1 className="timer">{formatTime(time)}</h1>
      <div className="buttons">
        <button
          onClick={handleStart}
          className="btn start"
          disabled={isRunning}
        >
          Start
        </button>
        <button
          onClick={handleStop}
          className="btn stop"
          disabled={!isRunning}
        >
          Stop
        </button>
        <button
          onClick={handleReset}
          className="btn reset"
          disabled={time === 0}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
