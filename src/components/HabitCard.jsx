function HabitCard({
  habit,
  toggleHabit,
}) {
  return (
    <div className="habit-card">
      <div
        className="habit-item"
        onClick={() =>
          toggleHabit(habit.id)
        }
      >
        {habit.completed ? "☑" : "☐"}{" "}
        {habit.name}
      </div>

      <div className="streak-text">
        🔥 {habit.streak} Day Streak
      </div>

      <div className="history-row">
        {habit.history.map(
          (day, index) => (
            <span
              key={index}
              className={
                day
                  ? "history-dot completed"
                  : "history-dot"
              }
            >
              ●
            </span>
          )
        )}
      </div>
    </div>
  );
}

export default HabitCard;