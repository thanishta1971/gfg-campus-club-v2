import { useState, useRef, useEffect } from 'react';
import './AISolver.css';

const suggestions = [
  'Explain Dynamic Programming with an example',
  'What is the time complexity of QuickSort?',
  'How does BFS differ from DFS?',
  'Explain Binary Search with code',
  'What is a HashMap and how does it work?',
  'How to reverse a linked list?',
];

function Message({ msg }) {
  return (
    <div className={`msg msg--${msg.role}`}>
      <div className="msg-avatar">
        {msg.role === 'user' ? '👤' : '🤖'}
      </div>
      <div className="msg-bubble">
        {msg.role === 'assistant' && (
          <div className="msg-label">GfG AI Tutor</div>
        )}
        <div className="msg-text" style={{whiteSpace: 'pre-wrap'}}>{msg.content}</div>
      </div>
    </div>
  );
}

export default function AISolver() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm your AI DSA & Coding Tutor, powered by Claude 🤖\n\nAsk me anything about:\n• Data Structures & Algorithms\n• Time & Space Complexity\n• Code debugging & optimization\n• Interview prep questions\n• Any programming concept!\n\nWhat would you like to learn today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesRef = useRef(null);

  useEffect(() => {
    // Scroll only the chat box. scrollIntoView would also move the whole page on load.
    const box = messagesRef.current;
    box?.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg || loading) return;
    setInput('');

    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are an expert DSA and programming tutor for college students at a GeeksforGeeks campus club. 
Your job is to explain concepts clearly, give examples with code when helpful, and help students prepare for placements.
Keep responses concise but complete. Use plain text formatting (no markdown asterisks or hashes).
When sharing code, keep it clean and well-commented.
Be encouraging and supportive — many students are beginners.`,
          messages: newMessages.map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await response.json();
      const reply = data.content?.[0]?.text || 'Sorry, I could not generate a response. Please try again.';
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Oops! Could not connect to AI. Please check your internet connection and try again.'
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="ai-page">
      <section className="page-header">
        <div className="container ai-page-header">
          <div>
            <p className="section-label">// ai tutor</p>
            <h1 className="page-header__title">DSA Doubt Solver 🤖</h1>
            <p className="page-header__sub">Ask any coding or DSA question and get instant AI-powered help, 24/7.</p>
          </div>
          <div className="ai-badges">
            <span className="ai-badge"><span className="ai-badge-dot"></span> Powered by Claude AI</span>
            <span className="ai-badge">⚡ Instant answers</span>
            <span className="ai-badge">🎓 Placement-focused</span>
          </div>
        </div>
      </section>

      <section className="section ai-section">
        <div className="container ai-layout">
          {/* SUGGESTIONS SIDEBAR */}
          <div className="ai-sidebar">
            <h3 className="ai-sidebar-title">💡 Try asking</h3>
            <div className="ai-suggestions">
              {suggestions.map(s => (
                <button
                  key={s}
                  className="ai-suggestion"
                  onClick={() => sendMessage(s)}
                  disabled={loading}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="ai-info">
              <h4>What I can help with</h4>
              <ul>
                <li>📊 DSA concepts & theory</li>
                <li>💻 Code writing & debugging</li>
                <li>⏱ Time & space complexity</li>
                <li>🏢 Interview questions (FAANG)</li>
                <li>🧠 Problem-solving approach</li>
                <li>🔍 Dry runs & tracing</li>
              </ul>
            </div>
          </div>

          {/* CHAT AREA */}
          <div className="ai-chat">
            <div className="ai-chat-header">
              <div className="ai-status">
                <span className="ai-status-dot"></span>
                GfG AI Tutor — Online
              </div>
              <button className="btn btn-outline ai-clear-btn" onClick={() => setMessages([{
                role: 'assistant',
                content: "Hi! I'm your AI DSA & Coding Tutor. Ask me anything about DSA, algorithms, or programming!"
              }])}>
                Clear Chat
              </button>
            </div>

            <div className="ai-messages" ref={messagesRef}>
              {messages.map((m, i) => <Message key={i} msg={m} />)}
              {loading && (
                <div className="msg msg--assistant">
                  <div className="msg-avatar">🤖</div>
                  <div className="msg-bubble">
                    <div className="msg-label">GfG AI Tutor</div>
                    <div className="ai-typing">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="ai-input-area">
              <textarea
                className="ai-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask a DSA question... (Enter to send, Shift+Enter for new line)"
                rows={2}
                disabled={loading}
              />
              <button
                className="btn btn-primary ai-send-btn"
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
              >
                {loading ? '...' : 'Send →'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
