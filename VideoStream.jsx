import { useEffect, useRef } from "react";

export default function VideoStream({ url }) {
  const imgRef = useRef(null);

  useEffect(() => {
    if (!imgRef.current) return;

    // Assign the stream URL directly to <img>. Browser handles MJPEG streams.
    imgRef.current.src = url;

    return () => {
      // Stop stream when component unmounts
      imgRef.current.src = "";
    };
  }, [url]);

  return (
    <div style={{ background: "#000", padding: 10 }}>
      <img
        ref={imgRef}
        alt="MJPEG Stream"
        style={{
          maxWidth: "100%",
          height: "auto",
          display: "block",
          background: "#000"
        }}
      />
    </div>
  );
}
