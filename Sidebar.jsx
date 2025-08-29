import React, { useState, useContext } from 'react';
import './Sidebar.css';
import { assets } from '../../assets/assets';
import { context } from '../../context/context';

const Sidebar = () => {
  const [extended, setExtended] = useState(false);

  const {
    onSent,
    prevPrompts,
    setRecentPrompt,
    newChat
  } = useContext(context);

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  return (
    <div className={`sidebar ${extended ? 'sidebar-extended' : ''}`}>
      <div className="top-section">
        <img
          className="menu-icon"
          src={assets.menu_icon}
          onClick={() => setExtended(prev => !prev)}
          alt="Menu"
        />

        <div className="new-chat" onClick={newChat}>
          <img src={assets.plus_icon} alt="new-chat" />
          {extended && <p>New Chat</p>}
        </div>

        <div className="recent">
          {extended && <p className="recent-title">Recent</p>}
          {prevPrompts.map((prompt, index) => (
            <div
              key={index}
              className="recent-entry"
              onClick={() => loadPrompt(prompt)}
            >
              <img src={assets.message_icon} alt="msg" />
              {extended && <p>{prompt.slice(0, 18)}...</p>}
            </div>
          ))}
        </div>
      </div>

      <div className="bottom">
        <div className="bottom-item">
          <img src={assets.question_icon} alt="help" />
          {extended && <p>Help</p>}
        </div>
        <div className="bottom-item">
          <img src={assets.history_icon} alt="history" />
          {extended && <p>Activity</p>}
        </div>
        <div className="bottom-item">
          <img src={assets.setting_icon} alt="settings" />
          {extended && <p>Settings</p>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
