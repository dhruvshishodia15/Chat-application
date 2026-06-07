import { useCallback, useState, useRef, useEffect } from 'react';
import { useSocket } from '../context/SocketContext';
import { SOCKET_EVENTS } from '../utils/constants';

export const useChat = () => {
  const { socket, activeUsers } = useSocket();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typing, setTyping] = useState({});
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    socket.on(SOCKET_EVENTS.NEW_MESSAGE, (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on(SOCKET_EVENTS.USER_TYPING, (data) => {
      setTyping((prev) => ({
        ...prev,
        [data.senderId]: true,
      }));
    });

    socket.on(SOCKET_EVENTS.STOP_TYPING, (data) => {
      setTyping((prev) => ({
        ...prev,
        [data.senderId]: false,
      }));
    });

    socket.on(SOCKET_EVENTS.MESSAGE_SEEN, (data) => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg._id === data.messageId
            ? { ...msg, status: 'seen' }
            : msg
        )
      );
    });

    return () => {
      socket.off(SOCKET_EVENTS.NEW_MESSAGE);
      socket.off(SOCKET_EVENTS.USER_TYPING);
      socket.off(SOCKET_EVENTS.STOP_TYPING);
      socket.off(SOCKET_EVENTS.MESSAGE_SEEN);
    };
  }, [socket]);

  const sendMessage = useCallback(
    (data) => {
      if (!socket) return;
      socket.emit(SOCKET_EVENTS.NEW_MESSAGE, data);
    },
    [socket]
  );

  const emitTyping = useCallback(
    (receiverId) => {
      if (!socket) return;
      socket.emit(SOCKET_EVENTS.USER_TYPING, { receiverId });

      // Clear previous timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Set new timeout to emit stop typing after 3 seconds
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit(SOCKET_EVENTS.STOP_TYPING, { receiverId });
      }, 3000);
    },
    [socket]
  );

  const markMessageAsSeen = useCallback(
    (messageId, conversationId) => {
      if (!socket) return;
      socket.emit(SOCKET_EVENTS.MESSAGE_SEEN, {
        messageId,
        conversationId,
      });
    },
    [socket]
  );

  const isUserOnline = useCallback(
    (userId) => activeUsers.includes(userId),
    [activeUsers]
  );

  return {
    messages,
    setMessages,
    sendMessage,
    emitTyping,
    markMessageAsSeen,
    isUserOnline,
    typing,
  };
};
