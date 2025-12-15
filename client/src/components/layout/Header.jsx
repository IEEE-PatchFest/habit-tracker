import { Link } from 'react-router-dom'

function Header({ username }) {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
      <h1 className="text-xl font-semibold text-sky-300">
        Hello, {username} 👋
      </h1>
      <Link to="/add">
        <button className="px-4 py-2 rounded-lg bg-sky-500 text-slate-900 font-medium hover:bg-sky-600">
          + Add Habit
        </button>
      </Link>
    </header>
  );
}

export default Header;
