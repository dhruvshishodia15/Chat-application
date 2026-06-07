const MessageSkeleton = ({ alignment = 'left' }) => {
  const isRight = alignment === 'right';

  return (
    <div className={`flex ${isRight ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`w-32 h-10 rounded-2xl ${
          isRight ? 'bg-gray-300 rounded-br-none' : 'bg-gray-200 rounded-bl-none'
        } animate-pulse`}
      />
    </div>
  );
};

export default MessageSkeleton;
