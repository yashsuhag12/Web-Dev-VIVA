import React, { createContext, useContext, useState } from "react";
import "./App.css";

// 1. Create Context
const ThemeContext = createContext();

// 2. Create Provider Component
const ThemeProvider = ({ children }) => {

  // Initial value = false
  // false means Light Theme
  const [theme, setTheme] = useState(false);

  // Function to change theme
  const toggleTheme = () => {
    setTheme(!theme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Custom Hook
const useTheme = () => useContext(ThemeContext);

// 4. Main UI Component
const Home = () => {

  // Access global state
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={theme ? "dark" : "light"}>

      <h1>
        {theme ? "Dark Theme" : "Light Theme"}
      </h1>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>

      <p>
      </p>

    </div>
  );
};

// 5. App Component
export default function App() {
  return (
    <ThemeProvider>
      <Home />
    </ThemeProvider>
  );
}