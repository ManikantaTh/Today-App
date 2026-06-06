import ProgressCard from "../components/ProgressCard";
import HabitCard from "../components/HabitCard";

function HomeScreen({
  greeting,
  name,
  habits,
  progress,
  setScreen,
  toggleHabit,
}) {
  return (
    <div className="home-container">
      <div className="home-header">
        <h2>{greeting},</h2>

        <h1 className="user-name">
          {name}
        </h1>
      </div>

      <div className="app-title">
        <h2>Today</h2>

        <p>
          Small Steps for Yourself
        </p>
      </div>

      <ProgressCard
        progress={progress}
      />

      <div className="card">
        <h3>Today's Habits</h3>

        {habits.length === 0 ? (
          <p>No habits yet</p>
        ) : (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              toggleHabit={
                toggleHabit
              }
            />
          ))
        )}

        <button
          className="start-btn"
          onClick={() =>
            setScreen("addHabit")
          }
        >
          + Add Habit
        </button>
      </div>
    </div>
  );
}

export default HomeScreen;