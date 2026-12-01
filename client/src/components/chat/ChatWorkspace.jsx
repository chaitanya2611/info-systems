import { MessageCircle } from "lucide-react";
import ChatPanel from "./ChatPanel.jsx";

export default function ChatWorkspace({ user, activeChat, chatThreads, setActiveChat, sendChatMessage }) {
  const isAdmin = user?.role === "admin";
  return (
    <div className={`chat-workspace ${isAdmin ? "" : "customer-chat"}`}>
      {isAdmin && (
        <aside className="panel chat-list">
          <div className="panel-heading"><h3>Customers</h3><MessageCircle size={20} /></div>
          {chatThreads.length ? chatThreads.map((thread) => (
            <button type="button" className={`chat-thread-btn ${activeChat?.customer === thread.customer ? "active" : ""}`} key={thread.customer} onClick={() => setActiveChat(thread)}>
              <strong>{thread.customerName}</strong>
              <span>{thread.messages.at(-1)?.body || thread.customerEmail}</span>
            </button>
          )) : <div className="empty-state">No customer chats yet.</div>}
        </aside>
      )}
      <ChatPanel user={user} thread={activeChat} sendChatMessage={sendChatMessage} />
    </div>
  );
}
