import {  useState } from "react";
import { isSameDay } from 'date-fns'
import {type Habit, HabitContext} from './useHabits'

type HabitProviderProps = {
    children: React.ReactNode
}

export function HabitProvider({ children }: HabitProviderProps) {
    // all context related code will go here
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
    return <HabitContext value={{ habits, addHabit, deleteHabit, toggleHabit }}>{children}</HabitContext>
}

