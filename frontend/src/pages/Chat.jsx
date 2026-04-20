import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { messageAPI } from '../services/api';
import { io } from 'socket.io-client';
import Navbar from '../components/common/Navbar';
import { Send, Search } from 'lucide-react';
import './Chat.css';

export default function Chat() {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [activeContact, setActiveContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [search, setSearch] = useState('');
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    messageAPI.getContacts().then(res => setContacts(res.data));
    socketRef.current = io('http://localhost:5000');
    socketRef.current.emit('user:online', user._id);
    socketRef.current.on('users:online', setOnlineUsers);
    socketRef.current.on('message:receive', (msg) => {
      setMessages(prev => [...prev, msg]);
    });
    return () => socketRef.current?.disconnect();
  }, []);

  useEffect(() => {
    if (activeContact) {
      messageAPI.getConversation(activeContact._id).then(res => setMessages(res.data));
    }
  }, [activeContact]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || !activeContact) return;
    const msg = { sender: user._id, receiver: activeContact._id, content: input, createdAt: new Date() };
    setMessages(prev => [...prev, msg]);
    socketRef.current?.emit('message:send', { to: activeContact._id, message: msg });
    await messageAPI.send(activeContact._id, { content: input });
    setInput('');
  };

  const filteredContacts = contacts.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <Navbar />
      <div className="chat-layout">
        <div className="chat-sidebar">
          <div className="chat-search">
            <Search size={15} />
            <input placeholder="Search contacts..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="contacts-list">
            {filteredContacts.length === 0 && <p className="text-muted text-sm" style={{ padding: '1rem' }}>No contacts yet</p>}
            {filteredContacts.map(c => (
              <div key={c._id} onClick={() => setActiveContact(c)}
                className={`contact-item ${activeContact?._id === c._id ? 'active' : ''}`}>
                <div style={{ position: 'relative' }}>
                  <div className="avatar" style={{ width: 38, height: 38, fontSize: '0.9rem' }}>{c.name[0]}</div>
                  {onlineUsers.includes(c._id) && <span className="online-dot" />}
                </div>
                <div>
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="text-xs text-muted">{c.role === 'mentor' ? c.company || 'Mentor' : 'Student'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chat-main">
          {!activeContact ? (
            <div className="chat-empty">
              <span style={{ fontSize: '3rem' }}>💬</span>
              <p className="text-muted">Select a contact to start chatting</p>
            </div>
          ) : (
            <>
              <div className="chat-header">
                <div className="flex items-center gap-2">
                  <div style={{ position: 'relative' }}>
                    <div className="avatar" style={{ width: 36, height: 36, fontSize: '0.9rem' }}>{activeContact.name[0]}</div>
                    {onlineUsers.includes(activeContact._id) && <span className="online-dot" />}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{activeContact.name}</p>
                    <p className="text-xs" style={{ color: onlineUsers.includes(activeContact._id) ? 'var(--success)' : 'var(--text2)' }}>
                      {onlineUsers.includes(activeContact._id) ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="messages-area">
                {messages.map((m, i) => {
                  const isMe = m.sender === user._id || m.sender?._id === user._id;
                  return (
                    <div key={i} className={`message ${isMe ? 'message-me' : 'message-them'}`}>
                      <div className="message-bubble">{m.content}</div>
                      <span className="message-time">{new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  );
                })}
                <div ref={bottomRef} />
              </div>

              <div className="chat-input-area">
                <input className="input" placeholder="Type a message..." value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()} />
                <button className="btn btn-primary" onClick={sendMessage} disabled={!input.trim()}>
                  <Send size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
