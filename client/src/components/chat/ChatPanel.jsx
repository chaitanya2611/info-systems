import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send } from "lucide-react";

export default function ChatPanel({ user, thread, sendChatMessage }) {
  const [draft, setDraft] = useState("");
  const messagesRef = useRef(null);
  const messageCount = thread?.messages.length || 0;

  useEffect(() => {
    if (!messagesRef.current) return;
    messagesRef.current.scrollTo({ top: messagesRef.current.scrollHeight, behavior: "smooth" });
  }, [thread?._id, messageCount]);

  if (!thread) {
    return (
      <section className="panel chat-panel">
        <div className="empty-state">Select a customer chat.</div>
      </section>
    );
  }

  const isAdmin = user.role === "admin";

  async function submitMessage(event) {
    event.preventDefault();
    await sendChatMessage(thread.customer, draft);
    setDraft("");
  }

  return (
    <section className="panel chat-panel">
      <div className="panel-heading">
        <div>
          <h3>{isAdmin ? thread.customerName : "Info Systems support"}</h3>
          <p className="fine-print">{isAdmin ? thread.customerEmail : "Messages are visible to store admins."}</p>
        </div>
        <MessageCircle size={22} />
      </div>
      <div className="chat-messages" ref={messagesRef}>
        {thread.messages.length ? thread.messages.map((message) => (
          <article className={`chat-message ${message.senderRole === user.role ? "mine" : ""}`} key={message._id}>
            <div><strong>{message.senderName}</strong><span>{new Date(message.createdAt).toLocaleString()}</span></div>
            <p>{message.body}</p>
          </article>
        )) : <div className="empty-state">No messages yet.</div>}
      </div>
      <form className="chat-compose" onSubmit={submitMessage}>
        <textarea value={draft} maxLength={1000} placeholder="Type a message" onChange={(event) => setDraft(event.target.value)} required />
        <button className="primary-btn" type="submit"><Send size={17} /> Send</button>
      </form>
    </section>
  );
}
