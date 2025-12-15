import React, { useState } from "react";

function HabitForm() {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState("");
  const [startDate, setStartDate] = useState("");
  const [customDays, setCustomDays] = useState([]);
  const [errors, setErrors] = useState({});

  // ✅ strict date validation
  const isValidDate = (dateString) => {
    const date = new Date(dateString);
    return (
      date instanceof Date &&
      !isNaN(date) &&
      dateString === date.toISOString().split("T")[0]
    );
  };

  const toggleDay = (day) => {
    setCustomDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day]
    );
  };

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Habit name is required";
    }

    if (!frequency) {
      newErrors.frequency = "Please select a frequency";
    }

    if (frequency === "custom" && customDays.length === 0) {
      newErrors.customDays = "Select at least one day";
    }

    if (!startDate || !isValidDate(startDate)) {
      newErrors.startDate = "Please select a valid start date";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // reset form
    setName("");
    setFrequency("");
    setStartDate("");
    setCustomDays([]);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">

      {/* Habit Name */}
      <div>
        <input
          type="text"
          placeholder="Enter habit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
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
          <option value="custom">Custom</option>
        </select>
        {errors.frequency && (
          <p className="text-red-500 text-sm mt-1">{errors.frequency}</p>
        )}
      </div>

      {/* Custom Days */}
      {frequency === "custom" && (
        <div>
          <div className="flex gap-2 flex-wrap">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <button
                type="button"
                key={day}
                onClick={() => toggleDay(day)}
                className={`px-3 py-1 rounded border ${
                  customDays.includes(day)
                    ? "bg-green-500 text-white"
                    : "border-gray-300"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
          {errors.customDays && (
            <p className="text-red-500 text-sm mt-1">
              {errors.customDays}
            </p>
          )}
        </div>
      )}

      {/* Start Date */}
      <div>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
        />
        {errors.startDate && (
          <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>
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
