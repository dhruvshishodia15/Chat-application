import { formatTime, truncateText } from '../utils/constants';
import { useChat } from '../hooks/useChat';

const ConversationItem = ({
  conversation,
  isSelected,
  onClick,
  currentUserId,
}) => {
  const { isUserOnline } = useChat();
  const otherUser = conversation.participants.find(p => p._id !== currentUserId);
  const lastMessage = conversation.lastMessage;

  if (!otherUser) return null;

  return (
    <div
      onClick={onClick}
      className={`p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${
        isSelected ? 'bg-blue-50' : ''
      }`}
    >
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src={otherUser.profileImage}
            alt={otherUser.username}
            className="w-12 h-12 rounded-full object-cover"
          />
          {isUserOnline(otherUser._id) && (
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-gray-900 truncate">
              {otherUser.username}
            </h3>
            {lastMessage && (
              <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                {formatTime(lastMessage.createdAt)}
              </span>
            )}
          </div>
          {lastMessage && (
            <p className="text-sm text-gray-600 truncate">
              {truncateText(lastMessage.content, 40)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConversationItem;
