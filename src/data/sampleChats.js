export const sampleConversations = [
  {
    _id: 'sample-conv-1',
    name: 'Dhruv',
    participants: [
      { _id: 'test-user-1', username: 'You', profileImage: '' },
      { _id: 'test-user-2', username: 'Dhruv', profileImage: '' },
    ],
    lastMessage: 'Hey! Free today??? .',
    unreadCount: 2,
    isSample: true,
  },
  {
    _id: 'sample-conv-2',
    name: 'Manish',
    participants: [
      { _id: 'test-user-1', username: 'You', profileImage: '' },
      { _id: 'test-user-3', username: 'Manish', profileImage: '' },
    ],
    lastMessage: 'This is a second sample conversation.',
    unreadCount: 0,
    isSample: true,
  },
];

export const sampleMessages = {
  'sample-conv-1': [
    {
      _id: 's1-m1',
      senderId: { _id: 'test-user-2', username: 'Dhruv' },
      content: "Hey! Free today???.",
      createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    },
    {
      _id: 's1-m2',
      senderId: { _id: 'test-user-1', username: 'You' },
      content: " No i dont think i am free today. lets catch up tommorrow.",
      createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    },
  ],
  'sample-conv-2': [
    {
      _id: 's2-m1',
      senderId: { _id: 'test-user-3', username: 'Manish' },
      content: 'Welcome to the second sample chat.',
      createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    },
  ],
};

export const TEST_USER_ID = 'test-user-1';
