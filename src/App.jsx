import { useState } from 'react';
import './App.css';

const App = () => {
  const [todo, setTodo] = useState([]);
  const [text, setText] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [edit, setEdit] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(null);

  const onClick = () => {
    if (text && description && date) {
      if (edit) {
        const updateTodo = [...todo];
        updateTodo[currentIndex] = {
          ...updateTodo[currentIndex],
          text,
          description,
          date,
        };
        setTodo(updateTodo);
        setEdit(false);
        setCurrentIndex(null);
      } else {
        setTodo([...todo, { text, description, date, isCompleted: false }]);
      }

      setText('');
      setDescription('');
      setDate('');
    }
  };

  const onDelete = index => {
    const todoCopy = [...todo];
    todoCopy.splice(index, 1);
    setTodo(todoCopy);
  };
  const onEdit = index => {
    const item = todo[index];

    setText(item.text);
    setDescription(item.description);
    setDate(item.date);

    setEdit(true);
    setCurrentIndex(index);
  };

  const onCheckTodo = (e, i) => {
    const todoCopy = [...todo];
    todoCopy[i].isCompleted = e.target.checked;
    setTodo(todoCopy);
  };

  const onKeyDown = e => {
    if (e.key === 'Enter') onClick();
  };

  return (
    <>
      <div className="background-image">
        <div className="todo-container">
          <h2 className="todo-title">To-Do List</h2>
          <div className="form-card">
            <div className="form-header">
  <h3>{edit ? 'Edit Task' : 'Add Task'}</h3>
            </div>
            <div className="inputs">
              <label>Title *</label>
              <input
                type="text"
                onChange={e => setText(e.target.value)}
                value={text}
                onKeyDown={onKeyDown}
              />
            </div>
            <div className="inputs">
              <label>Description *</label>
              <input
                type="text"
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </div>
            <div className="inputs">
              <label>Date *</label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
              />
            </div>

            <button type="button" className="button" onClick={onClick}>
              {edit ? 'UPDATE' : 'SUBMIT'}
            </button>

            <div className="todo-list">
              {todo.map((item, i) => (
                <div key={i} className="todo-list-item">
                  <div className="list-content">
                    <input type="checkbox" onChange={e => onCheckTodo(e, i)} />
                    <p
                      style={{
                        textDecoration: item.isCompleted
                          ? 'line-through'
                          : 'none',
                      }}
                    >
                      {item.text}
                    </p>
                    <p>Description: {item.description}</p>
                    <p>Date: {item.date}</p>
                  </div>
                  <i
                    className="fa-solid fa-trash"
                    onClick={() => onDelete(i)}
                  ></i>

                  <i
                    className="fa-solid fa-pencil"
                    onClick={() => onEdit(i)}
                  ></i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
