function HabitDetailScreen({
  habit,
  setScreen,
}) {
  return (
    <div className="home-container">
      <button
        className="start-btn"
        onClick={() =>
          setScreen("home")
        }
      >
        Back
      </button>

      <h1>{habit.name}</h1>

      <div className="card">
        <h3>
          Current Streak
        </h3>

        <h2>
          🔥 {habit.streak}
        </h2>
      </div>

      <div className="card">
        <h3>History</h3>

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
    </div>
  );
}

export default HabitDetailScreen;