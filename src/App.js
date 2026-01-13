import React, { useState, useEffect } from 'react';
import './App.css';
import CardForm from './components/CardForm';
import CardList from './components/CardList';

function App() {
  const [cards, setCards] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // 从localStorage加载数据
  useEffect(() => {
    const savedCards = localStorage.getItem('cards');
    if (savedCards) {
      setCards(JSON.parse(savedCards));
    }
  }, []);

  // 保存数据到localStorage
  useEffect(() => {
    localStorage.setItem('cards', JSON.stringify(cards));
  }, [cards]);

  const addCard = (card) => {
    const newCard = {
      id: Date.now(),
      ...card
    };
    setCards(prev => [newCard, ...prev]);
    setShowForm(false); // 添加完成后关闭表单
  };

  const deleteCard = (id) => {
    setCards(prev => prev.filter(card => card.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>卡片管理器</h1>
        <button 
          className="add-card-btn"
          onClick={() => setShowForm(!showForm)}
          title={showForm ? "取消添加" : "添加新卡片"}
        >
          {showForm ? '×' : '+'}
        </button>
      </header>
      
      <main className="app-main">
        <CardForm 
          onAddCard={addCard} 
          isExpanded={showForm}
          onToggle={setShowForm}
        />
        <CardList cards={cards} onDeleteCard={deleteCard} />
      </main>
    </div>
  );
}

export default App;