type UserMessageProps = {
  text: string;
};

const UserMessage = ({text}: UserMessageProps) => {
  return (
    <div className="px-3 py-2 w-max h-max max-w-[50%] leading-5 whitespace-pre-wrap wrap-anywhere bg-gray-500 rounded-2xl self-end">
      {text}
    </div>
  );
};

export default UserMessage;
