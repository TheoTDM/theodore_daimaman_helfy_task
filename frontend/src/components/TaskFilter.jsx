import '../styles/TaskFilter.css';

const FILTERS = ['all', 'pending', 'completed'];

function TaskFilter({ filter, onChange }) {
  return (
    <div className="task-filter">
      {FILTERS.map((value) => (
        <button
          key={value}
          className={filter === value ? 'active' : ''}
          onClick={() => onChange(value)}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

export default TaskFilter;
