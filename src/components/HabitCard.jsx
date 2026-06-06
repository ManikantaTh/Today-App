import { useState } from "react";

function HabitCard({
  habit,
  toggleHabit,
  deleteHabit,
  archiveHabit,
  editHabit,
}) {
  const [editing, setEditing] =
    useState(false);

  const [newName, setNewName] =
    useState(habit.name);

  const history =
    habit.history || [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
    ];

  return (
    <div
      className={
        habit.completed
          ? "habit-card completed-card"
          : "habit-card"
      }
    >
      {editing ? (
        <>
          <input
            className="name-input"
            value={newName}
            onChange={(e) =>
              setNewName(
                e.target.value
              )
            }
          />

          <button
            className="small-btn"
            onClick={() => {
              editHabit(
                habit.id,
                newName
              );

              setEditing(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <div
            className="habit-header"
            onClick={() =>
              toggleHabit(
                habit.id
              )
            }
          >
            <div className="habit-checkbox">
              {habit.completed
                ? "✓"
                : ""}
            </div>

            <div className="habit-info">
              <div className="habit-title">
                {habit.name}
              </div>

              <div className="streak-text">
                🔥 {habit.streak} Day
                Streak
              </div>
            </div>
          </div>

          <div className="history-row">
            {history.map(
              (
                day,
                index
              ) => (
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

          <div className="habit-actions">
            <button
              className="small-btn"
              onClick={() =>
                setEditing(
                  true
                )
              }
            >
              Edit
            </button>

            <button
              className="small-btn archive-btn"
              onClick={() =>
                archiveHabit(
                  habit.id
                )
              }
            >
              Archive
            </button>

            <button
              className="small-btn delete-btn"
              onClick={() =>
                deleteHabit(
                  habit.id
                )
              }
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default HabitCard;