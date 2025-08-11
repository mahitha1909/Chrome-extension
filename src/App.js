import React, { useEffect, useState } from "react";
import "./popup.css";

function App() {
  const [data, setData] = useState({});

  useEffect(() => {
    chrome.storage.local.get(null).then((res) => {
      setData(res);
    });
  }, []);

  return (
    <div className="popup">
      <h2>Time Spent (seconds)</h2>
      <ul>
        {Object.entries(data).map(([domain, seconds]) => (
          <li key={domain}>
            <strong>{domain}</strong>: {seconds.toFixed(1)}s
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
