import React, { useState } from 'react';
import './CardForm.css';

const CardForm = ({ onAddCard, isExpanded, onToggle }) => {
  const [title, setTitle] = useState('');
  const [contents, setContents] = useState([{ label: '', value: '' }]);

  const addContentField = () => {
    setContents(prev => [...prev, { label: '', value: '' }]);
  };

  const removeContentField = (index) => {
    if (contents.length > 1) {
      setContents(prev => prev.filter((_, i) => i !== index));
    }
  };

  const updateContent = (index, field, value) => {
    setContents(prev => prev.map((content, i) => 
      i === index ? { ...content, [field]: value } : content
    ));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('请输入标题');
      return;
    }

    const validContents = contents.filter(content => 
      content.label.trim() && content.value.trim()
    );
    if (validContents.length === 0) {
      alert('请至少添加一项内容（描述和内容都不能为空）');
      return;
    }

    onAddCard({
      title: title.trim(),
      contents: validContents.map(content => ({
        label: content.label.trim(),
        value: content.value.trim()
      }))
    });

    // 重置表单
    setTitle('');
    setContents([{ label: '', value: '' }]);
  };

  return (
    <div className="card-form">
      {isExpanded && (
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>标题</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="请输入卡片标题"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>内容</label>
            {contents.map((content, index) => (
              <div key={index} className="content-field">
                <input
                  type="text"
                  value={content.label}
                  onChange={(e) => updateContent(index, 'label', e.target.value)}
                  placeholder={`描述 ${index + 1} (如：用户名)`}
                  className="form-input label-input"
                />
                <textarea
                  value={content.value}
                  onChange={(e) => updateContent(index, 'value', e.target.value)}
                  placeholder={`内容 ${index + 1} (如：aaaa)`}
                  className="form-textarea"
                  rows="2"
                />
                {contents.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeContentField(index)}
                    className="remove-btn"
                  >
                    删除
                  </button>
                )}
              </div>
            ))}
            
            <button
              type="button"
              onClick={addContentField}
              className="add-content-btn"
            >
              + 添加内容
            </button>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              保存卡片
            </button>
            <button 
              type="button" 
              onClick={() => onToggle(false)}
              className="cancel-btn"
            >
              取消
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default CardForm;