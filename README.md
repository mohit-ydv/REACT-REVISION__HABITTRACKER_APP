# React + TypeScript + Vite

This project demonstrates a minimal React habit tracker app built with TypeScript and Vite.

## React.js Concepts Used

- **Functional Components**: All UI elements are built using React functional components.
- **Props**: Data and event handlers are passed between components using props.
- **State Management (`useState`)**: The app uses the `useState` hook to manage the list of habits.
- **Component Composition**: The UI is composed of multiple reusable components (`Header`, `HabitForm`, `HabitList`, `HabitItem`, `Button`).
- **TypeScript with React**: Type safety is enforced using TypeScript, including custom types for props and state.
- **Conditional Rendering**: Components render different UI based on the state (e.g., showing a message when there are no habits).
- **Event Handling**: Functions are passed as props to handle events like adding and deleting habits.
- **List Rendering with Keys**: Habits are rendered using `.map()` with unique keys.
- **Lifting State Up**: State is managed in the `App` component and passed down to children as needed.

## Libraries Used

- **React**: UI library for building user interfaces.
- **TypeScript**: Adds static typing to JavaScript.
- **Vite**: Fast build tool and development server.
- **date-fns**: Utility library for date manipulation and formatting.
- **ESLint**: Linting tool for code quality.
- **@vitejs/plugin-react**: Official Vite plugin for React.

## Getting Started

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

