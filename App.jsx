import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  // Task 1 - Counter
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const resetCounter = () => setCount(0);

  // Task 2 - Character Counter
  const [text, setText] = useState("");

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  // Task 3 - Stopwatch
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const startWatch = () => {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const stopWatch = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetWatch = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setSeconds(0);
  };

  const formatTime = () => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");

    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className="container">
      <h1>React Hooks Tasks</h1>

      {/* Task 1 */}
      <div className="card">
        <h2>Task 1: Counter Application</h2>

        <h3>Count: {count}</h3>

        <div className="btn-group">
          <button onClick={increment}>Increment</button>
          <button onClick={decrement}>Decrement</button>
          <button onClick={resetCounter}>Reset</button>
        </div>
      </div>

      {/* Task 2 */}
      <div className="card">
        <h2>Task 2: Live Character Counter</h2>

        <textarea
          placeholder="Enter text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <p>
          <strong>Characters:</strong> {text.length}
        </p>

        <p>
          <strong>Words:</strong> {words}
        </p>
      </div>

      {/* Task 3 */}
      <div className="card">
        <h2>Task 3: Stopwatch</h2>

        <h1 className="timer">{formatTime()}</h1>

        <div className="btn-group">
          <button onClick={startWatch}>Start</button>
          <button onClick={stopWatch}>Stop</button>
          <button onClick={resetWatch}>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default App;