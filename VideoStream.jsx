export default function VideoStream({ streamUrl }) {
    return (
      <div style={{ textAlign: "center" }}>
        <h2>Camera 1</h2>
  
        <img
          src={streamUrl}
          alt="MJPEG Stream"
          style={{
            width: "640px",
            height: "480px",
            objectFit: "cover",
            background: "black",
          }}
        />
      </div>
    );
  }

  
