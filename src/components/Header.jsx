// src/components/Header.jsx
const Header = () => {
  return (
    <header className="w-full h-16 bg-white shadow-md flex justify-between items-center px-6">
      <h1 className="text-xl font-semibold text-gray-700">Leave Management System</h1>
      <div className="flex items-center gap-4">
        <span className="text-gray-600">Hi, Admin</span>
        <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Logout</button>
      </div>
    </header>
  );
};

export default Header;
