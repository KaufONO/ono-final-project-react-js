import { useState } from 'react';

const TaskInput = ({ onAddTask }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAddTask(text.trim());
            setText('');
        }
    };

    return (
        <form className="task-input-container" onSubmit={handleSubmit} data-testid="task-form">
            <input
                type="text"
                className="task-input"
                placeholder="What needs to be done?"
                value={text}
                onChange={(e) => setText(e.target.value)}
                autoFocus
            />
            <button type="submit" className="add-button" disabled={!text.trim()}>
                Add
            </button>
        </form>
    );
};

export default TaskInput;
