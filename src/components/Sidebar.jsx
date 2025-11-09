import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-64 h-screen bg-gray-800 text-white">
      <div className="p-5 font-bold text-2xl">Dashboard</div>
      <nav>
         <NavLink to="/dashboard" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700">Job-Posting-Form</NavLink>
        <NavLink to="/dashboard/job-posted" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700">Job Posted</NavLink>
        <NavLink to="/dashboard/profile" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700">Profile</NavLink>
        <NavLink to="/dashboard/customer-analysis" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700">Customer Analysis</NavLink>
        <button onClick={handleLogout} className="block w-full text-left py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700">Logout</button>
      </nav>
    </div>
  );
};

export default Sidebar;