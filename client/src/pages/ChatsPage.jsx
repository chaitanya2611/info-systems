import LoginRequired from "../components/common/LoginRequired.jsx";
import ChatWorkspace from "../components/chat/ChatWorkspace.jsx";

export default function ChatsPage(props) {
  if (!props.user) return <LoginRequired message="Please login to view chats." />;

  return (
    <section className="content-section">
      <ChatWorkspace {...props} />
    </section>
  );
}
