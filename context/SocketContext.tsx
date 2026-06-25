'yse client';

import {
 createContext,
 useContext,
 useEffect,
 useState
} from "react";

import { io } from "socket.io-client";

const SocketContext =
createContext(null);

export const SocketProvider = ({
 children
}: any) => {

 const [socket,setSocket] =
 useState<any>(null);

 useEffect(() => {

   const newSocket = io(
     "http://192.168.100.8:5000"
   );

   setSocket(newSocket);

   return () => {
     newSocket.disconnect();
   };

 }, []);

 return (
   <SocketContext.Provider
     value={socket}
   >
     {children}
   </SocketContext.Provider>
 );
};

export const useSocket = () =>
 useContext(SocketContext);