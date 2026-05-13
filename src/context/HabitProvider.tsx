import { createContext, useState, useContext } from "react";
import { isSameDay } from 'date-fns'

export type Habit = {
    id: string,
    name: string,
    completions: Date[]
}

type Context = {
    habits: Habit[],
    addHabit: (name: string) => void,
    deleteHabit: (id: string) => void,
    toggleHabit: (id: string, date: Date) => void
}

type HabitProviderProps = {
    children: React.ReactNode
}

export const HabitContext = createContext<null | Context>(null);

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

export function useHabits() {
    const habitContext = useContext(HabitContext);
    if (habitContext === null) throw new Error('Null context')
    return habitContext;
}