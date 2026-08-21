import React, { useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const reference = useRef(null);

  function start() {
    if (reference.current !== null) return;

    reference.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
  }

  function stop() {
    clearInterval(reference.current);
    reference.current = null;
  }

  function restart() {
    clearInterval(reference.current);
    reference.current = null;
    setTime(0);
  }

  function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(
      2,
      "0"
    )}:${String(secs).padStart(2, "0")}`;
  }

  return (
    <div className="page">
      <div className="stopwatch-card">

        <div className="top-section">
          <span className="status-dot"></span>
          <span>STOPWATCH</span>
        </div>

        <h1>Focus Timer</h1>

        <div className="timer">
          {formatTime(time)}
        </div>

        <div className="buttons">

          <button className="start-btn" onClick={start}>
            <span>▶</span>
            Start
          </button>

          <button className="stop-btn" onClick={stop}>
            <span>⏸</span>
            Stop
          </button>

          <button className="restart-btn" onClick={restart}>
            <span>↻</span>
            Reset
          </button>

        </div>

        <p className="hint">
          Start the timer and stay focused 🚀
        </p>

      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <Stopwatch />
);