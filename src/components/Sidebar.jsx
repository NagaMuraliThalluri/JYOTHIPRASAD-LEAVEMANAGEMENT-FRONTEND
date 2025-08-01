// src/components/Sidebar.jsx
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <span role="img" aria-label="logo">📅</span>
        Leave Management
      </h2>
      <nav className="flex flex-col gap-4">
  <Link to="/" className="hover:text-green-400">Dashboard</Link>
  <Link to="/calendar" className="hover:text-green-400">Leave Calendar</Link>
  <Link to="/attendance" className="hover:text-green-400">Attendance</Link>
  <Link to="/team" className="hover:text-green-400">Team</Link>
  <Link to="/payroll" className="hover:text-green-400">Payroll</Link>
  <Link to="/apply-leave" className="hover:text-green-400">Apply Leave</Link> {/* ← Add this */}
</nav>

    </div>
  );
};

export default Sidebar;
