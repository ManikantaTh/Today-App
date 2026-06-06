function AddHabitScreen({
  habitName,
  setHabitName,
  saveHabit,
}) {
  return (
    <div className="container">
      <h2>Add New Habit</h2>

      <input
        className="name-input"
        type="text"
        placeholder="Habit Name"
        value={habitName}
        onChange={(e) =>
          setHabitName(
            e.target.value
          )
        }
      />

      <button
        className="start-btn"
        disabled={!habitName.trim()}
        onClick={saveHabit}
      >
        Save Habit
      </button>
    </div>
  );
}

export default AddHabitScreen;