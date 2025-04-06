"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";

interface VideoData {
  videoId: string;
  title: string;
  summary: string;
  status: "processing" | "complete";
}

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
});

export const useSocket = () => useContext(SocketContext);

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    const socketInstance = io(
      process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5001"
    );

    socketInstance.on("connect", () => {
      console.log("🟢 Socket connected");
      setIsConnected(true);
    });

    socketInstance.on("disconnect", () => {
      console.log("🔴 Socket disconnected");
      setIsConnected(false);
    });

    // Handle video creation
    socketInstance.on("video-created", (data: VideoData) => {
      console.log("🟢 Video created:", data);
      // Invalidate both user-videos and folder-videos queries
      queryClient.invalidateQueries({ queryKey: ["user-videos"] });
      queryClient.invalidateQueries({ queryKey: ["folder-videos"] });
    });

    // Handle video updates (title and description)
    socketInstance.on("video-updated", (data: VideoData) => {
      console.log("🟢 Video updated:", data);
      // Invalidate both user-videos and folder-videos queries
      queryClient.invalidateQueries({ queryKey: ["user-videos"] });
      queryClient.invalidateQueries({ queryKey: ["folder-videos"] });
    });

    // Handle upload success
    socketInstance.on("upload-success", (data: { filename: string }) => {
      console.log("🟢 Upload success:", data);
      // Invalidate both user-videos and folder-videos queries
      queryClient.invalidateQueries({ queryKey: ["user-videos"] });
      queryClient.invalidateQueries({ queryKey: ["folder-videos"] });
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, [queryClient]);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
}
