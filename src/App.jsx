// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import LeaveApply from "./pages/LeaveApply"; // ✅ Correct component name
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar />
        <div className="flex-grow p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/apply-leave" element={<LeaveApply />} /> {/* ✅ Updated path */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
