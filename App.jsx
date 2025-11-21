import { useState } from "react";
import VideoStream from "./components/VideoStream";

function App() {
  const [cameraId, setCameraId] = useState(0);

  // CHANGE THIS to your OrangePi’s IP + port
  const backend = "http://192.168.2.50:8000";

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Custom Vision Code</h1>

      <label>
        Camera ID:
        <input
          type="number"
          value={cameraId}
          onChange={(e) => setCameraId(Number(e.target.value))}
          min={0}
          style={{ marginLeft: 10 }}
        />
      </label>

      <div style={{ marginTop: 20 }}>
        <VideoStream url={`${backend}/video/stream/${cameraId}`} />
      </div>
    </div>
  );
}

export default App;
