import { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io(process.env.REACT_APP_API_HOST, {
  autoConnect: false,
  auth: (cb) => cb({ token: sessionStorage.getItem("auth") }),
});

function Socket() {
  const [isConnected, setIsConnected] = useState(socket.connected);

  useEffect(() => {
    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  const emit = (path, payload) => {
    socket.emit(path, payload);
  };
  const on = (path, cb) => {
    socket.off(path);
    socket.on(path, cb);
  };

  return {
    isConnected,
    on,
    emit,
  };
}

// Entra na room da súmula para receber só os eventos dela.
// Reentra a cada reconexão (o servidor esquece as rooms quando o socket cai).
export function useSumulaRoom(sumulaId) {
  useEffect(() => {
    if (!sumulaId) return;
    const join = () => socket.emit("join", { sumulaId });

    socket.on("connect", join);
    if (socket.connected) join();
    else socket.connect();

    return () => {
      socket.off("connect", join);
      socket.emit("leave", { sumulaId });
    };
  }, [sumulaId]);
}

export default Socket;
