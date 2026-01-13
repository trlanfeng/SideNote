import React from 'react';
import Card from './Card';
import './CardList.css';

const CardList = ({ cards, onDeleteCard }) => {
  if (cards.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <p>还没有卡片</p>
        <p className="empty-subtitle">点击上方按钮添加第一个卡片</p>
      </div>
    );
  }

  return (
    <div className="card-list">
      {cards.map(card => (
        <Card 
          key={card.id} 
          card={card} 
          onDelete={() => onDeleteCard(card.id)}
        />
      ))}
    </div>
  );
};

export default CardList;