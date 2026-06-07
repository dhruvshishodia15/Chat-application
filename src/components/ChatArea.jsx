import { useEffect, useRef, useState } from 'react';
import { formatTime } from '../utils/constants';
import { useChat } from '../hooks/useChat';
import MessageSkeleton from './MessageSkeleton';

const ChatArea = ({
  conversation,
  messages,
  loading,
  currentUserId,
}) => {
  const { isUserOnline } = useChat();
  const messagesEndRef = useRef(null);
  const [displayedMessages, setDisplayedMessages] = useState([]);

  useEffect(() => {
    setDisplayedMessages(messages);
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [displayedMessages]);

  if (!conversation) {
    return (
      <div className="flex-1 bg-background flex items-center justify-center">
        <p className="text-gray-400 text-lg">Select a conversation to start chatting</p>
      </div>
    );
  }

  const otherUser = conversation.participants.find(
    (p) => p._id !== currentUserId
  );

  return (
    <div className="flex-1 bg-background flex flex-col overflow-hidden">
      {/* Chat Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={otherUser.profileImage}
            alt={otherUser.username}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-gray-900">
              {otherUser.username}
            </h2>
            <p className="text-xs text-gray-500">
              {isUserOnline(otherUser._id)
                ? 'Online'
                : otherUser.lastSeen
                ? `Last seen ${formatTime(otherUser.lastSeen)}`
                : 'Offline'}
            </p>
          </div>
          {isUserOnline(otherUser._id) && (
            <div className="w-2 h-2 bg-green-500 rounded-full" />
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
        {loading ? (
          <>
            <MessageSkeleton alignment="left" />
            <MessageSkeleton alignment="right" />
            <MessageSkeleton alignment="left" />
          </>
        ) : displayedMessages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400">No messages yet. Start the conversation!</p>
          </div>
        ) : (
          displayedMessages.map((message) => (
            <div
              key={message._id}
              className={`flex ${
                message.senderId._id === currentUserId
                  ? 'justify-end'
                  : 'justify-start'
              } animate-fade-in`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl break-words ${
                  message.senderId._id === currentUserId
                    ? 'bg-primary text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-900 rounded-bl-none'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.senderId._id === currentUserId
                      ? 'text-blue-100'
                      : 'text-gray-600'
                  }`}
                >
                  {formatTime(message.createdAt)}
                </p>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatArea;
