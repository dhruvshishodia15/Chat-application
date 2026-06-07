import React from 'react';
import { sampleConversations } from '../data/sampleChats';

const AuthSidebar = ({ onSelectConversation }) => {
  return (
    <div className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col h-full p-4">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Sample Chats</h2>
        <p className="text-gray-500 mt-1">No login required — open a sample conversation.</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {sampleConversations.map((c) => (
          <div
            key={c._id}
            onClick={() => onSelectConversation && onSelectConversation(c)}
            className="p-3 rounded hover:bg-gray-100 cursor-pointer flex items-center justify-between"
          >
            <div>
              <div className="font-medium">{c.name}</div>
              <div className="text-xs text-gray-500">{c.lastMessage}</div>
            </div>
            {c.unreadCount > 0 && (
              <div className="bg-primary text-white text-xs px-2 py-1 rounded">{c.unreadCount}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuthSidebar;
