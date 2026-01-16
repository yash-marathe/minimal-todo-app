import { useState } from 'react';

function AddTodo({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      return;
    }

    onAdd(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="input flex-1"
        maxLength={200}
      />
      <button
        type="submit"
        className="btn-primary"
        disabled={!text.trim()}
      >
        Add
      </button>
    </form>
  );
}

export default AddTodo;