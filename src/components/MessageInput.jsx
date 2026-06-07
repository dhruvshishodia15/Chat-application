import { useState, useRef, useEffect } from 'react';
import { FiSend, FiSmile } from 'react-icons/fi';
import { useChat } from '../hooks/useChat';
import EmojiPicker from 'emoji-picker-react';

const MessageInput = ({
  conversationId,
  receiverId,
  currentUserId,
  onSendMessage,
}) => {
  const [message, setMessage] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [isComposing, setIsComposing] = useState(false);
  const { emitTyping } = useChat();
  const emojiPickerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target)
      ) {
        setShowEmoji(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    onSendMessage({
      content: message.trim(),
      conversationId,
      receiverId,
    });

    setMessage('');
    setShowEmoji(false);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setMessage(value);

    // Emit typing indicator
    if (value.length > 0) {
      emitTyping(receiverId);
    }
  };

  const handleEmojiClick = (emojiObject) => {
    setMessage((prev) => prev + emojiObject.emoji);
    setShowEmoji(false);
  };

  return (
    <div className="bg-white border-t border-gray-200 px-6 py-4">
      <form onSubmit={handleSendMessage} className="relative">
        <div className="flex items-end gap-3 relative">
          {/* Emoji Button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowEmoji(!showEmoji)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="Emoji"
            >
              <FiSmile className="w-5 h-5 text-gray-600" />
            </button>

            {showEmoji && (
              <div
                ref={emojiPickerRef}
                className="absolute bottom-12 left-0 z-50"
              >
                <EmojiPicker
                  onEmojiClick={handleEmojiClick}
                  theme="light"
                  height={400}
                  width={320}
                />
              </div>
            )}
          </div>

          {/* Input */}
          <input
            type="text"
            value={message}
            onChange={handleInputChange}
            onCompositionStart={() => setIsComposing(true)}
            onCompositionEnd={() => setIsComposing(false)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!message.trim()}
            className="p-2 bg-primary text-white rounded-full hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Send message"
          >
            <FiSend className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default MessageInput;
