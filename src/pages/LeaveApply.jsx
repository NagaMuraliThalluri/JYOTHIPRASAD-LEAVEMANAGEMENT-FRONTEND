// src/pages/LeaveApply.jsx
import { useState } from "react";
import axios from "axios";

const LeaveApply = () => {
  const [form, setForm] = useState({
    employee: "",
    type: "Casual",
    from_date: "",
    to_date: "",
    reason: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3001/api/leaves", form);
      alert("Leave applied successfully!");
      setForm({ employee: "", type: "Casual", from_date: "", to_date: "", reason: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to apply for leave.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Apply for Leave</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
        <input
          name="employee"
          value={form.employee}
          onChange={handleChange}
          placeholder="Employee Name"
          required
          className="p-2 border rounded"
        />
        <select name="type" value={form.type} onChange={handleChange} className="p-2 border rounded">
          <option value="Casual">Casual</option>
          <option value="Sick">Sick</option>
          <option value="Annual">Annual</option>
        </select>
        <input
          name="from_date"
          type="date"
          value={form.from_date}
          onChange={handleChange}
          required
          className="p-2 border rounded"
        />
        <input
          name="to_date"
          type="date"
          value={form.to_date}
          onChange={handleChange}
          required
          className="p-2 border rounded"
        />
        <textarea
          name="reason"
          value={form.reason}
          onChange={handleChange}
          placeholder="Reason"
          className="p-2 border rounded"
        ></textarea>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Apply
        </button>
      </form>
    </div>
  );
};

export default LeaveApply;
