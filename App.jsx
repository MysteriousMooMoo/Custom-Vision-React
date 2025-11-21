import VideoStream from "./VideoStream";

function App() {
  return (
    <div>
      <VideoStream streamUrl="http://<ORANGEPI-IP>:8080/stream.mjpeg" />
    </div>
  );
}

export default App;

