import { useState, useMemo } from "react";
import "./App.css";

export default function JournalApp({ userName = "Friend", onLogout }) {
  const [activeTab, setActiveTab] = useState("write"); // "write" | "journal" | "reflect"

  const [entries] = useState([
    "I felt really anxious about my exams today.",
    "Had a small argument with a friend, feeling guilty.",
  ]);

  const [chatMessages, setChatMessages] = useState([
    { from: "ai", text: "Hey, I’m here with you. What’s on your mind today?" },
  ]);
  const [chatInput, setChatInput] = useState("");

  const todayInfo = useMemo(() => {
    const d = new Date();
    const dayName = d.toLocaleDateString(undefined, { weekday: "long" });
    const monthDay = d.toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
    });
    return { dayName, monthDay };
  }, []);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = { from: "you", text: chatInput.trim() };
    const aiReply = {
      from: "ai",
      text: "Thank you for sharing that. How does it feel when you say this out loud?",
    };
    setChatMessages((prev) => [...prev, userMsg, aiReply]);
    setChatInput("");
  };

  return (
    <div className="journal-page">
      <div className="journal-shell">
        {/* LEFT NAV */}
        <nav className="nav-rail">
          <button
            className={`nav-item ${activeTab === "write" ? "nav-active" : ""}`}
            onClick={() => setActiveTab("write")}
            title="Today"
          >
            🖊
          </button>
          <button
            className={`nav-item ${activeTab === "journal" ? "nav-active" : ""}`}
            onClick={() => setActiveTab("journal")}
            title="Journal"
          >
            📒
          </button>
          <button
            className={`nav-item ${activeTab === "reflect" ? "nav-active" : ""}`}
            onClick={() => setActiveTab("reflect")}
            title="Reflect with AI"
          >
            💬
          </button>

          <div className="nav-spacer" />

          <button className="nav-item logout-btn" onClick={onLogout} title="Logout">
            ⏏
          </button>
        </nav>

        {/* MAIN CONTENT */}
        <main className="main-pane">
          {activeTab === "write" && (
            <section className="pane-inner">
              <div className="today-heading">
                <div className="today-date">
                  <span className="today-small">{todayInfo.monthDay}</span>
                  <h1 className="today-big">{todayInfo.dayName}</h1>
                  <p className="today-sub">#1 / Today</p>
                </div>
              </div>
              <div className="write-body">
                <p className="hint-dot">• Write here...</p>
                <textarea
                  className="write-textarea"
                  placeholder="Start typing your thoughts for today…"
                  rows={10}
                />
              </div>
            </section>
          )}

          {activeTab === "journal" && (
            <section className="pane-inner center-pane">
              <h1 className="page-title">Journal</h1>
              {entries.length === 0 ? (
                <p className="center-text">
                  Your journal is still empty, click on the 🖊 and write your first entry
                  for today…
                </p>
              ) : (
                <div className="entries-list">
                  {entries.map((e, i) => (
                    <div key={i} className="entry-row">
                      <span className="entry-dot">•</span>
                      <p>{e}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === "reflect" && (
            <section className="pane-inner center-pane">
              <h1 className="page-title">Reflect</h1>
              <p className="center-text">
                Once you have created an entry, Reflect will help you look back at your
                experiences to learn and grow.
                <br />
                <br />
                For now, you can talk to the support bot below.
              </p>

              <div className="chat-box">
                <div className="chat-messages">
                  {chatMessages.map((m, i) => (
                    <div
                      key={i}
                      className={`chat-line ${
                        m.from === "you" ? "chat-you" : "chat-ai"
                      }`}
                    >
                      <span className="chat-from">
                        {m.from === "you" ? "You" : "AI"}
                      </span>
                      <span className="chat-text">{m.text}</span>
                    </div>
                  ))}
                </div>
                <div className="chat-input-row">
                  <textarea
                    rows={2}
                    className="chat-input"
                    placeholder="Share what’s on your mind…"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                  />
                  <button className="primary-btn chat-send" onClick={handleSendMessage}>
                    Send
                  </button>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

