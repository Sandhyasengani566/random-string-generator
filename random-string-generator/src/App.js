import React, { useState, useCallback } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState("");
  const [randomString, setRandomString] = useState("");

  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

  const generateString = useCallback(() => {
    if (!length || length <= 0) {
      alert("Please enter a valid length!");
      return;
    }

    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      result += characters[randomIndex];
    }
    setRandomString(result);
  }, [length]);

  return (
    <div className="container">
      <div className="card">
        <h1> Random String Generator</h1>

        <input
          type="number"
          placeholder="Enter any length..."
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />

        <button onClick={generateString}>
          Generate String
        </button>

        {randomString && (
          <div className="output">
            <p>{randomString}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;