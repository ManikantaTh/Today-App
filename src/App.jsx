import "./App.css";
import { useState, useEffect } from "react";

import WelcomeScreen from "./screens/WelcomeScreen";
import NameScreen from "./screens/NameScreen";
import HomeScreen from "./screens/HomeScreen";
import AddHabitScreen from "./screens/AddHabitScreen";

const DEV_MODE = true;

function App() {
  const [screen, setScreen] = useState("welcome");

  const [name, setName] = useState("");

  const [habitName, setHabitName] =
    useState("");

  const [selectedHabit, setSelectedHabit] =
    useState(null);

  const [habits, setHabits] =
    useState(() => {
      const saved =
        localStorage.getItem(
          "today_habits"
        );

      return saved
        ? JSON.parse(saved)
        : [];
    });

  const [archivedHabits, setArchivedHabits] =
    useState(() => {
      const saved =
        localStorage.getItem(
          "today_archived_habits"
        );

      return saved
        ? JSON.parse(saved)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "today_habits",
      JSON.stringify(habits)
    );
  }, [habits]);

  useEffect(() => {
    localStorage.setItem(
      "today_archived_habits",
      JSON.stringify(
        archivedHabits
      )
    );
  }, [archivedHabits]);

  useEffect(() => {
    if (DEV_MODE) return;

    const savedName =
      localStorage.getItem(
        "today_username"
      );

    if (savedName) {
      setName(savedName);
      setScreen("home");
    }
  }, []);

  const getGreeting = () => {
    const hour =
      new Date().getHours();

    if (hour >= 5 && hour < 12)
      return "Good Morning 🌱";

    if (hour >= 12 && hour < 17)
      return "Good Afternoon 🌿";

    if (hour >= 17 && hour < 21)
      return "Good Evening 🌳";

    return "Tomorrow Starts Today ✨";
  };

  const saveHabit = () => {
    const newHabit = {
      id: Date.now(),

      name: habitName,

      completed: false,

      streak: 0,
      bestStreak: 0,

      archived: false,

      reminderTime: "",

      pomodoroMinutes: 25,

      createdAt: Date.now(),

      lastCompletedDate: null,

      history: [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
      ],
    };

    setHabits([
      ...habits,
      newHabit,
    ]);

    setHabitName("");

    setScreen("home");
  };

  const toggleHabit = (id) => {
    setHabits(
      habits.map((habit) => {
        if (habit.id !== id) {
          return habit;
        }

        const completed =
          !habit.completed;

        const history = [
          ...(habit.history || [
            false,
            false,
            false,
            false,
            false,
            false,
            false,
          ]),
        ];

        history[6] = completed;

        const streak = completed
          ? habit.streak + 1
          : Math.max(
              habit.streak - 1,
              0
            );

        return {
          ...habit,
          completed,
          streak,
          bestStreak: Math.max(
            streak,
            habit.bestStreak || 0
          ),
          lastCompletedDate:
            completed
              ? Date.now()
              : habit.lastCompletedDate,
          history,
        };
      })
    );
  };

  const deleteHabit = (id) => {
    setHabits(
      habits.filter(
        (habit) =>
          habit.id !== id
      )
    );
  };

  const archiveHabit = (id) => {
    const habit = habits.find(
      (h) => h.id === id
    );

    if (!habit) return;

    setArchivedHabits([
      ...archivedHabits,
      {
        ...habit,
        archived: true,
      },
    ]);

    setHabits(
      habits.filter(
        (h) => h.id !== id
      )
    );
  };

  const editHabit = (
    id,
    newName
  ) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              name: newName,
            }
          : habit
      )
    );
  };

  const completedHabits =
    habits.filter(
      (habit) => habit.completed
    ).length;

  const progress =
    habits.length === 0
      ? 0
      : Math.round(
          (completedHabits /
            habits.length) *
            100
        );

  if (screen === "welcome") {
    return (
      <WelcomeScreen
        setScreen={setScreen}
      />
    );
  }

  if (screen === "name") {
    return (
      <NameScreen
        name={name}
        setName={setName}
        setScreen={setScreen}
      />
    );
  }

  if (screen === "addHabit") {
    return (
      <AddHabitScreen
        habitName={habitName}
        setHabitName={
          setHabitName
        }
        saveHabit={saveHabit}
      />
    );
  }

  return (
    <HomeScreen
      greeting={getGreeting()}
      name={name}
      habits={habits}
      progress={progress}
      setScreen={setScreen}
      toggleHabit={toggleHabit}
      deleteHabit={deleteHabit}
      archiveHabit={archiveHabit}
      editHabit={editHabit}
      archivedHabits={
        archivedHabits
      }
      selectedHabit={
        selectedHabit
      }
      setSelectedHabit={
        setSelectedHabit
      }
    />
  );
}

export default App;