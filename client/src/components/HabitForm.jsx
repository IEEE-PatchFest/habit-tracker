import React, { useState } from "react";

function HabitForm() {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState("");
  const [startDate, setStartDate] = useState("");

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Habit name is required";
    }

    if (!frequency) {
      newErrors.frequency = "Please select a frequency";
    }

    if (!startDate || isNaN(new Date(startDate).getTime())) {
      newErrors.startDate = "Please select a valid start date";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return; // ❌ stop submission
    }

    // ✅ form is valid
    console.log({ name, frequency, startDate });

    // optional: reset form
    setName("");
    setFrequency("");
    setStartDate("");
    setErrors({});
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto space-y-4"
    >
      {/* Habit Name */}
      <div>
        <input
          type="text"
          placeholder="Enter habit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">
            {errors.name}
          </p>
        )}
      </div>

      {/* Frequency */}
      <div>
        <select
          value={frequency}
          onChange={(e) => setFrequency(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
        >
          <option value="">Select frequency</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>
        {errors.frequency && (
          <p className="text-red-500 text-sm mt-1">
            {errors.frequency}
          </p>
        )}
      </div>

      {/* Start Date */}
      <div>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
        />
        {errors.startDate && (
          <p className="text-red-500 text-sm mt-1">
            {errors.startDate}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg"
      >
        Add Habit
      </button>
    </form>
  );
}

export default HabitForm;
// validation added

