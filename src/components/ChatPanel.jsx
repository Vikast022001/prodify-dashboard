import { useRef, useEffect, useState } from 'react'
import '../styles/ChatPanel.css'

function ChatPanel({ messages, onSend }) {
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return    // don't send empty messages
    onSend(input)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <div>
          <h3 className="chat-title">AI Assistant</h3>
          <div className="chat-status">
            <span className="status-dot"></span>
            Online
          </div>
        </div>
        <button className="chat-action-btn">⋯</button>
      </div>

      {/* Messages area */}
      <div className="messages-area">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`message ${msg.role}`}
          >
            {msg.role === 'assistant' && (
              <div className="msg-avatar ai-avatar">✦</div>
            )}
            <div className="msg-content">
              <div className="msg-bubble">{msg.text}</div>
              <div className="msg-time">{msg.time}</div>
            </div>
            {msg.role === 'user' && (
              <div className="msg-avatar user-avatar">JD</div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="chat-input-area">
        <input
          type="text"
          className="chat-input"
          placeholder="Ask Prodify anything..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="send-btn"
          onClick={handleSend}
          disabled={!input.trim()}
        >
          ➤
        </button>
      </div>
    </div>
  )
}

export default ChatPanel