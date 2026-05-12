import Header from "./components/Header";
import { HabitForm } from "./components/HabitForm";
import { HabitList } from "./components/HabitList";
import { useState } from "react";
import type { Habit } from "./components/HabitList";
import { isSameDay } from 'date-fns'

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);

  function addHabit(name: string) {
    setHabits(current => [...current, { id: crypto.randomUUID(), name, completions: [] }])
  };

  function deleteHabit(id: string) {
    setHabits(current => current.filter(habit => habit.id !== id))
  };

  function toggleHabit(id: string, date: Date) {
    setHabits(curr => curr.map(habit => {
      if (habit.id !== id) return habit;

      const alreadyDone = habit.completions.some(c => isSameDay(c, date))
      const completions = alreadyDone ? habit.completions.filter(c => !isSameDay(c, date)) : [...habit.completions, date]

      return { ...habit, completions };
    }));
  }

  return <div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
    <Header />
    <HabitForm addHabit={addHabit} />
    <HabitList deleteHabit={deleteHabit} habits={habits} toggleHabit={toggleHabit} />
  </div>;
}
