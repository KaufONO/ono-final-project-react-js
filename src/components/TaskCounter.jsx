
const TaskCounter = ({ count }) => {
    return (
        <span className="task-counter" data-testid="task-counter">
            {count} {count === 1 ? 'task' : 'tasks'} remaining
        </span>
    );
};

export default TaskCounter;
