import { useEffect, useState } from 'react';
import { FaSearch, FaArrowLeft } from 'react-icons/fa';
import { userService } from '../services/api';

const UserSearchModal = ({ isOpen, onClose, onSelectUser }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const handleSearch = async () => {
      setLoading(true);
      try {
        const response = await userService.searchUsers(searchQuery);
        setSearchResults(response.data.users);
      } catch (error) {
        console.error('Search error:', error);
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(handleSearch, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end md:items-center justify-center z-50">
      <div className="bg-white w-full md:w-96 rounded-t-3xl md:rounded-2xl p-6 max-h-96 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FaArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="font-bold text-lg">New Message</h2>
          <div className="w-8" />
        </div>

        {/* Search Input */}
        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            autoFocus
          />
          <FaSearch className="absolute right-3 top-3 text-gray-400" />
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-20">
              <p className="text-gray-400">Searching...</p>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="flex items-center justify-center h-20">
              <p className="text-gray-400">
                {searchQuery ? 'No users found' : 'Type to search'}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {searchResults.map((user) => (
                <div
                  key={user._id}
                  onClick={() => {
                    onSelectUser(user);
                    onClose();
                  }}
                  className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors flex items-center gap-3"
                >
                  <img
                    src={user.profileImage}
                    alt={user.username}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{user.username}</p>
                    <p className="text-xs text-gray-500">
                      {user.isOnline ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserSearchModal;
