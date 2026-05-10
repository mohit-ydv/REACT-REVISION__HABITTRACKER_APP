import Header from "./components/Header";
import { HabitForm } from "./components/HabitForm";
import { HabitList } from "./components/HabitList";
import { useState } from "react";
import type { Habit } from "./components/HabitList";

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);

  function addHabit(name: string) {
    setHabits(current => [...current, { id: crypto.randomUUID(), name }])
  };

  function deleteHabit(id: string) {
    setHabits(current => current.filter(habit => habit.id !== id))
  };

  return <div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
    <Header />
    <HabitForm addHabit={addHabit}/>
    <HabitList deleteHabit={deleteHabit} habits={habits} />
  </div>;
}
