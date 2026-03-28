import React, { useState, useEffect } from 'react';
import Chat from './Chat'; 
import Sidebar from './Sidebar';

const MessageInbox = ({ receiverId }) => {
  const [senders, setSenders] = useState([]);
  const [selectedSender, setSelectedSender] = useState(null);

  const fetchSenders = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/messages/inbox/${receiverId}`);
      const data = await res.json();
      setSenders(data);
    } catch (err) {
      console.error('Failed to load senders', err);
    }
  };

  useEffect(() => {
    fetchSenders();
  }, [receiverId]);

  return (
    <>
        <Sidebar/>
        <div
      style={{
        display: 'flex',
        gap: '20px',
        backgroundColor: '#f9f9f9',           
        padding: '20px',
        borderRadius: '10px',
        marginLeft: '300px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        height: '100vh',
      }}
    >
      <div
        style={{
          width: '220px',
          borderRight: '1px solid #e0e0e0',
          paddingRight: '15px',
          overflowY: 'auto',
        }}
      >
        <h5 style={{ marginBottom: '15px' }}>Inbox</h5>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {senders.map((sender) => (
            <li key={sender.sender_id}>
              <button
                onClick={() => setSelectedSender(sender.sender_id)}
                className='btn btn-outline-dark btn-sm w-100 mb-2'
              >
                {sender.users?.username || sender.sender_id}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        {selectedSender ? (
          <Chat senderId={receiverId} receiverId={selectedSender} />
        ) : (
          <div
            style={{
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#666',
            }}
          >
            <p>Select a sender to start chatting</p>
          </div>
        )}
      </div>
    </div>
    </>
  );
};

export default MessageInbox;
