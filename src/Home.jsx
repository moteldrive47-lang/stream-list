import { useState } from 'react';

export default function Home() {
  const [inputValue, setInputValue] = useState('');
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const newItem = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setItems((prev) => [...prev, newItem]);
    setInputValue('');
  };

  const handleToggleComplete = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleStartEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  const handleSaveEdit = (id) => {
    const trimmed = editText.trim();
    if (!trimmed) return;

    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, text: trimmed } : item
      )
    );
    setEditingId(null);
    setEditText('');
  };

  const handleEditKeyDown = (e, id) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSaveEdit(id);
    } else if (e.key === 'Escape') {
      setEditingId(null);
      setEditText('');
    }
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '20px' }}>
      <h1 style={{ lineHeight: '1.25', marginBottom: '12px' }}>
        Welcome to EZTechMovie StreamList
      </h1>
      <p style={{ marginBottom: '20px' }}>
        Add movies or shows to your list, mark them complete, edit, or delete.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}
      >
        <input
          type="text"
          aria-label="Movie or show title"
          placeholder="Enter a movie or show..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{ flex: 1, padding: '10px' }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontSize: '18px' }}
          >
            add
          </span>
          Add
        </button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((item) => (
          <li
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              marginBottom: '8px',
              border: '1px solid #ccc',
              borderRadius: '6px',
            }}
          >
            {editingId === item.id ? (
              <div style={{ display: 'flex', gap: '8px', flex: 1 }}>
                <input
                  type="text"
                  aria-label="Edit movie or show title"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => handleEditKeyDown(e, item.id)}
                  autoFocus
                  style={{ flex: 1, padding: '6px' }}
                />
                <button
                  type="button"
                  onClick={() => handleSaveEdit(item.id)}
                  style={{ cursor: 'pointer', padding: '6px 10px' }}
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  style={{ cursor: 'pointer', padding: '6px 10px' }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <span
                  style={{
                    flex: 1,
                    textAlign: 'left',
                    textDecoration: item.completed ? 'line-through' : 'none',
                    opacity: item.completed ? 0.6 : 1,
                  }}
                >
                  {item.text}
                </span>

                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    onClick={() => handleToggleComplete(item.id)}
                    aria-label={`Mark ${item.text} as ${item.completed ? 'incomplete' : 'complete'}`}
                    title="Complete"
                    style={{ cursor: 'pointer', background: 'none', border: 'none' }}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      check_circle
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStartEdit(item)}
                    aria-label={`Edit ${item.text}`}
                    title="Edit"
                    style={{ cursor: 'pointer', background: 'none', border: 'none' }}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      edit
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Delete ${item.text}`}
                    title="Delete"
                    style={{ cursor: 'pointer', background: 'none', border: 'none' }}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
