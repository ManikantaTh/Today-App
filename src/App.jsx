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

  useEffect(() => {
    localStorage.setItem(
      "today_habits",
      JSON.stringify(habits)
    );
  }, [habits]);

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
      history: [false, false, false, false, false, false, false],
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
      habits.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              completed:
                !habit.completed,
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
    />
  );
}

export default App;