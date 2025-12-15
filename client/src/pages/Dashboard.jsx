import { useState } from "react";
import HabitCard from "../components/HabitCard";
import EditHabitModal from "../components/EditHabitModal";

function Dashboard({ habits, setHabits }) {
  const [editingHabit, setEditingHabit] = useState(null);

  function handleEdit(habit) {
    setEditingHabit(habit);
  }

  function handleSave(updatedHabit) {
    // Update habit locally (instant UI update)
    setHabits((prev) =>
      prev.map((h) => (h._id === updatedHabit._id ? updatedHabit : h))
    );

    setEditingHabit(null);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="grid gap-4">
        {habits.map((habit) => (
          <HabitCard
            key={habit._id}
            habit={habit}
            onEdit={handleEdit}
          />
        ))}
      </div>

      {editingHabit && (
        <EditHabitModal
          habit={editingHabit}
          onClose={() => setEditingHabit(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default Dashboard;
