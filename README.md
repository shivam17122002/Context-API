# React Context API Theme Switcher

A simple React project built with Vite that demonstrates how to use the Context API for global theme management.

The app uses a shared `ThemeContext` to switch between `light` and `dark` mode across multiple components like the navbar, hero section, and footer.

## Features

- Global theme state using React Context API
- Light and dark mode toggle button
- Shared theme access with a custom `useTheme()` hook
- Clean component-based structure
- Built with React and Vite

## Project Preview

This project includes:

- `NavBar` with a theme toggle button
- `HeroCard` showing the active theme
- `Footer` that updates based on the selected theme

## Tech Stack

- React
- Vite
- JavaScript (JSX)
- Context API
- Tailwind CSS utilities with inline styling

## Project Structure

```text
REACT-APP/
├── README.md
└── ContextAPI/
    ├── package.json
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── assets/
        ├── Camponents/
        │   ├── NavBar.jsx
        │   ├── HeroCard.jsx
        │   └── Footer.jsx
        └── Context/
            └── ThemeContext.jsx
```

## How It Works

`ThemeContext.jsx` creates a global context that stores:

- `theme` - the current theme value
- `toggleTheme` - a function to switch between `light` and `dark`

The whole app is wrapped with `ThemeProvider`, so any component can access the theme using the custom `useTheme()` hook.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repository-name.git
```

### 2. Move into the project folder

```bash
cd REACT-APP/ContextAPI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

## Learning Goal

This project is a beginner-friendly example of how to:

- avoid prop drilling
- share state between components
- organize context logic in a reusable way

## Future Improvements

- Save theme preference in `localStorage`
- Add icons for dark and light mode
- Improve responsive styling
- Rename `Camponents` to `Components` for cleaner structure

## Author

Created by [Your Name](https://github.com/your-username)
