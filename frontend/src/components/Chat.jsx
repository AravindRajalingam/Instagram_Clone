import React, { useState, useEffect, useRef } from 'react';

const Chat = ({ senderId, receiverId }) => {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchMessages = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/messages?user1=${senderId}&user2=${receiverId}`
      );
      const data = await res.json();
      setMessages(data);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const sendMessage = async () => {
    if (!messageText.trim() && !mediaUrl.trim()) return;

    const payload = {
      sender_id: senderId,
      receiver_id: receiverId,
      message_text: messageText,
      media_url: mediaUrl
    };

    try {
      await fetch(`http://localhost:5000/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      setMessageText('');
      setMediaUrl('');
      fetchMessages(); 
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [senderId, receiverId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="chat-container" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <div className="message-box" style={{ height: '400px', overflowY: 'scroll', padding: '10px', border: '1px solid #ccc', borderRadius: '10px' }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              textAlign: msg.sender_id === senderId ? 'right' : 'left',
              margin: '10px 0'
            }}
          >
            {msg.message_text && <p style={{ backgroundColor: '#eee', display: 'inline-block', padding: '8px', borderRadius: '10px' }}>{msg.message_text}</p>}
            {msg.media_url && (
              <img src={msg.media_url} alt="media" style={{ maxWidth: '200px', borderRadius: '10px', marginTop: '5px' }} />
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-box" style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
        <input
          type="text"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="Type a message..."
          className="form-control"
        />
        <input
          type="text"
          value={mediaUrl}
          onChange={(e) => setMediaUrl(e.target.value)}
          placeholder="Optional media URL"
          className="form-control"
        />
        <button onClick={sendMessage} className="btn btn-primary">Send</button>
      </div>
    </div>
  );
};

export default Chat;
