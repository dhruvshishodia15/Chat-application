import { FaSearch, FaSignOutAlt } from 'react-icons/fa';
import ConversationItem from './ConversationItem';

const Sidebar = ({
  conversations = [],
  selectedConversation,
  onSelectConversation,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onLogout,
  currentUserId,
}) => {
  return (
    <div className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <button
            onClick={onLogout}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Logout"
          >
            <FaSignOutAlt className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchQuery}
            onChange={onSearchChange}
            onKeyPress={(e) => e.key === 'Enter' && onSearchSubmit()}
            className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-colors"
          />
          <FaSearch className="absolute right-3 top-3 text-gray-400" />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p className="text-center p-4">No conversations yet</p>
          </div>
        ) : (
          conversations.map((conversation) => (
            <ConversationItem
              key={conversation._id}
              conversation={conversation}
              isSelected={selectedConversation?._id === conversation._id}
              onClick={() => onSelectConversation(conversation)}
              currentUserId={currentUserId}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;
