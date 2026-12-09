import { useState, useEffect } from 'react';
import TaskItem from './TaskItem';
import '../styles/TaskList.css';

const AUTOPLAY_DELAY = 4000;

function getCardsPerView() {
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function TaskList({ tasks, onEdit, onToggle, onDelete }) {
  // position only goes up or down, never resets to 0 when we reach the end (endless)
  const [position, setPosition] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView);
  const [paused, setPaused] = useState(false);

  const total = tasks.length;
  const canSlide = total > 1;
  // during a slide one card leaves and another one enters, so we need
  // one more task than visible cards so we dont show a task twice
  const visibleCount = canSlide ? Math.min(cardsPerView, total - 1) : 1;

  useEffect(() => {
    const handleResize = () => setCardsPerView(getCardsPerView());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!canSlide || paused) return;
    const timer = setTimeout(() => setPosition((p) => p + 1), AUTOPLAY_DELAY);
    return () => clearTimeout(timer);
  }, [position, canSlide, paused]);

  if (total === 0) {
    return <p className="task-list-empty">No tasks to show</p>;
  }

  const wrap = (slot) => ((slot % total) + total) % total;

  // only the visible cards plus one hidden card on each side are rendered
  const slots = [];
  for (let slot = position - 1; slot <= position + visibleCount; slot++) {
    slots.push(slot);
  }

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="carousel-row">
        {canSlide && (
          <button
            className="carousel-arrow"
            onClick={() => setPosition((p) => p - 1)}
            aria-label="Previous task"
          >
            ‹
          </button>
        )}

        <div className="carousel-viewport" style={{ '--cards': visibleCount }}>
          {slots.map((slot) => (
            <div key={slot} className="carousel-slide" style={{ '--offset': slot - position }}>
              <TaskItem
                task={tasks[wrap(slot)]}
                onEdit={onEdit}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            </div>
          ))}
        </div>

        {canSlide && (
          <button
            className="carousel-arrow"
            onClick={() => setPosition((p) => p + 1)}
            aria-label="Next task"
          >
            ›
          </button>
        )}
      </div>

      <p className="carousel-counter">
        {wrap(position) + 1} / {total}
      </p>
    </div>
  );
}

export default TaskList;
