import { useEffect, useRef } from "react";

export default function WebSocketMonitor({ onData }) {
  const socketRef = useRef(null);

  useEffect(() => {
    if (socketRef.current) return; // prevent duplicate connections

    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8080";
    socketRef.current = new WebSocket(wsUrl);

    socketRef.current.onopen = () => {
      console.log("Frontend WebSocket Connected");
    };

    socketRef.current.onmessage = (event) => {
      const parsed = JSON.parse(event.data);
      onData(parsed);
    };

    socketRef.current.onerror = (err) => {
      console.log("WebSocket error:", err);
    };

    socketRef.current.onclose = () => {
      console.log("Frontend WebSocket Closed");
    };

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
    };
  }, []);

  return null;
}