
const TaskFilter = ({ filter, setFilter }) => {
    const filters = ['all', 'active', 'completed'];

    return (
        <div className="filter-container">
            {filters.map((f) => (
                <button
                    key={f}
                    className={`filter-btn ${filter === f ? 'active' : ''}`}
                    onClick={() => setFilter(f)}
                    style={{ textTransform: 'capitalize' }}
                >
                    {f}
                </button>
            ))}
        </div>
    );
};

export default TaskFilter;
