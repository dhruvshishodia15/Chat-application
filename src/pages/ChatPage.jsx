import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../hooks/useChat';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import MessageInput from '../components/MessageInput';
import UserSearchModal from '../components/UserSearchModal';
import AuthSidebar from '../components/AuthSidebar';
import { sampleConversations, sampleMessages, TEST_USER_ID } from '../data/sampleChats';
import { conversationService, userService } from '../services/api';
import { FaPlus } from 'react-icons/fa';
import { generateId } from '../utils/constants';

const ChatPage = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { messages, setMessages, sendMessage } = useChat();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [showUserSearch, setShowUserSearch] = useState(false);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUserId(parsedUser._id);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) {
      setConversations(sampleConversations);
      setUserId(TEST_USER_ID);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!userId) return;
    const fetchConversations = async () => {
      try {
        const response = await conversationService.getConversations();
        setConversations(response.data.conversations);
      } catch (error) {
        console.error('Error fetching conversations:', error);
      }
    };
    fetchConversations();
  }, [userId]);

  useEffect(() => {
    if (!selectedConversation) return;
    const fetchMessages = async () => {
      setLoading(true);
      if (selectedConversation.isSample) {
        setMessages(sampleMessages[selectedConversation._id] || []);
        setLoading(false);
        return;
      }
      try {
        const response = await conversationService.getMessages(
          selectedConversation._id
        );
        setMessages(response.data.messages);
      } catch (error) {
        console.error('Error fetching messages:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, [selectedConversation]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    try {
      await userService.searchUsers(searchQuery);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const handleSelectUser = async (selectedUser) => {
    try {
      const response = await userService.getOrCreateConversation(
        selectedUser._id
      );
      const conversation = response.data.conversation;
      const existingConv = conversations.find((c) => c._id === conversation._id);
      if (!existingConv) setConversations((prev) => [conversation, ...prev]);
      setSelectedConversation(conversation);
      setSearchQuery('');
    } catch (error) {
      console.error('Error creating conversation:', error);
    }
  };

  const handleSendMessage = async (data) => {
    const { content, conversationId, receiverId } = data;
    const messageId = generateId();
    const newMessage = {
      _id: messageId,
      senderId: { _id: userId, username: user?.username, profileImage: user?.profileImage },
      receiverId: receiverId,
      content: content,
      status: 'sent',
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, newMessage]);
    if (selectedConversation && selectedConversation.isSample) {
      return; // don't call socket or persist for sample chats
    }
    sendMessage({ conversationId, receiverId, content, messageId });
    try {
      await conversationService.createMessage(conversationId, { content, receiverId });
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  

  return (
    <div className="flex h-screen bg-background">
      <div className="hidden md:flex">
        {isAuthenticated ? (
          <Sidebar
            conversations={conversations}
            selectedConversation={selectedConversation}
            onSelectConversation={setSelectedConversation}
            searchQuery={searchQuery}
            onSearchChange={(e) => setSearchQuery(e.target.value)}
            onSearchSubmit={handleSearch}
            onLogout={handleLogout}
            currentUserId={userId}
          />
        ) : (
          <AuthSidebar onSelectConversation={setSelectedConversation} />
        )}
      </div>

      <div className="flex-1 flex flex-col">
        {!selectedConversation && (
          <div className="md:hidden flex-1">
            {isAuthenticated ? (
              <Sidebar
                conversations={conversations}
                selectedConversation={selectedConversation}
                onSelectConversation={setSelectedConversation}
                searchQuery={searchQuery}
                onSearchChange={(e) => setSearchQuery(e.target.value)}
                onSearchSubmit={handleSearch}
                onLogout={handleLogout}
                currentUserId={userId}
              />
            ) : (
              <AuthSidebar onSelectConversation={setSelectedConversation} />
            )}
          </div>
        )}

        {selectedConversation && (
          <div className="flex-1 flex flex-col">
            <ChatArea
              conversation={selectedConversation}
              messages={messages}
              loading={loading}
              currentUserId={userId}
            />
            <MessageInput
              conversationId={selectedConversation._id}
              receiverId={selectedConversation.participants.find((p) => p._id !== userId)?._id}
              currentUserId={userId}
              onSendMessage={handleSendMessage}
            />
          </div>
        )}

        {!selectedConversation && (
          <div className="hidden md:flex flex-1 bg-background flex-col items-center justify-center">
            <div className="text-center">
              {isAuthenticated ? (
                <>
                  <p className="text-gray-400 text-lg mb-4">Select a conversation to start chatting</p>
                  <button
                    onClick={() => setShowUserSearch(true)}
                    className="px-6 py-2 bg-primary text-white rounded-full hover:bg-blue-600 transition-colors flex items-center gap-2"
                  >
                    <FaPlus /> New Message
                  </button>
                </>
              ) : (
                <>
                  <h1 className="text-2xl font-semibold text-gray-900 mb-2">Welcome to the Chat App</h1>
                  <p className="text-gray-500 mb-4">Open a sample chat from the left sidebar to try the UI.</p>
                </>
              )}
            </div>
          </div>
        )}

        {!selectedConversation && (
          <div className="md:hidden flex items-center justify-center p-4">
            {isAuthenticated ? (
              <button
                onClick={() => setShowUserSearch(true)}
                className="px-6 py-3 bg-primary text-white rounded-full hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                <FaPlus /> New Message
              </button>
            ) : (
              <div className="text-center">
                <div className="font-semibold">Welcome to the Chat App</div>
                <div className="text-sm text-gray-500">Open a sample chat from the left sidebar.</div>
              </div>
            )}
          </div>
        )}
      </div>

      <UserSearchModal isOpen={showUserSearch} onClose={() => setShowUserSearch(false)} onSelectUser={handleSelectUser} />
    </div>
  );
};

export default ChatPage;
