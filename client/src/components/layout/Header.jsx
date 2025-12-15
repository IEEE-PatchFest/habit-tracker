import { Link } from "react-router-dom";
import ThemeToggle from "../ThemeToggle";
import React from 'react'

function Header({ username }) {
  return (
    <header
      className="
        flex items-center justify-between
        px-4 py-3 sm:px-6 sm:py-4
        shadow-md border-b
      "
      style={{
        backgroundColor: "var(--card-bg)",
        borderColor: "var(--border-color)",
      }}
    >
      <h1 className="text-xl sm:text-2xl font-semibold truncate">
        Hello, {username} 👋
      </h1>

      <div className="flex items-center gap-3">
        <Link to="/addHabit">
          <button
            className="
              px-3 py-1.5 sm:px-5 sm:py-2
              rounded-lg font-medium text-sm sm:text-base
              shadow-sm transition-colors duration-200
            "
            style={{
              backgroundColor: "var(--accent-color, #38bdf8)",
              color: "var(--text-color)",
            }}
          >
            + Add Habit
          </button>
        </Link>

        <ThemeToggle />
      </div>
    </header>
  );
}

export default Header;
