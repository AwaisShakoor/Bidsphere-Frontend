import { io, Socket } from "socket.io-client";

export type BidUpdatedPayload = {
  itemId: string;
  currentBid: number;
  bidId: string;
};

export type ItemWatchingPayload = {
  itemId: string;
  watching: number;
};

export type AuctionStatusPayload = {
  auctionId: string;
  status: string;
};

export type NotificationNewPayload = {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string | Date;
  auctionId: string | null;
  itemId: string | null;
};

const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:8080";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      withCredentials: true,
      transports: ["websocket"],
      autoConnect: true,
    });
  }
  return socket;
}
