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
        {habit.completed
          ? "☑"
          : "☐"}{" "}
        {habit.name}
      </div>

      <div className="streak-text">
        🔥 {habit.streak} days
      </div>
    </div>
  );
}

export default HabitCard;