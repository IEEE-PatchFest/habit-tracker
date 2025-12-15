import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { useEffect, useState } from 'react'
import Header from './Header'
import 'react-toastify/dist/ReactToastify.css'

function Layout() {
  const [habits, setHabits] = useState(() => {
    const stored = localStorage.getItem("habits");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    resetStreakIfMissed();
  }, []);

  const resetStreakIfMissed = () => {
    const today = new Date();

    habits.forEach(habit => {
      if (!habit.lastCompleted) return;

      const lastDate = new Date(habit.lastCompleted);
      const diffDays = Math.floor((today - lastDate) / 86400000);

      if (habit.freq.mode === "daily" && diffDays > 1) {
        habit.currentStreak = 0;
      }

      if (habit.freq.mode === "weekly" && diffDays > 7) {
        habit.currentStreak = 0;
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Header username="Aditya" />
      <main className="p-6">
        <ToastContainer position="top-right" autoClose={2000} />
        <Outlet context={{ habits, setHabits }} />
      </main>
    </div>
  );
}

export default Layout;
