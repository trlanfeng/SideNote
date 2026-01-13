import React, { useState } from 'react';
import './Card.css';

const Card = ({ card, onDelete }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleDelete = () => {
    if (window.confirm(`确定要删除卡片"${card.title}"吗？`)) {
      onDelete();
    }
  };

  const copyToClipboard = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch (err) {
      // 降级方案
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">{card.title}</h3>
        <button 
          className="delete-card-btn"
          onClick={handleDelete}
          title="删除卡片"
        >
          ×
        </button>
      </div>
      
      <div className="card-content">
        {card.contents.map((content, index) => (
          <div key={index} className="content-item">
            <div className="content-text">
              <span className="content-label">{content.label}：</span>
              <span className="content-value">{content.value}</span>
            </div>
            <button
              className={`copy-btn ${copiedIndex === index ? 'copied' : ''}`}
              onClick={() => copyToClipboard(content.value, index)}
              title="复制内容"
            >
              {copiedIndex === index ? '✓' : '📋'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;