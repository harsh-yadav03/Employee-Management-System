


import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaBuilding, FaCalendarAlt, FaCogs, FaMoneyBillWave, FaTachometerAlt, FaUsers } from 'react-icons/fa'
import { useAuth } from '../../context/authContext';

const Sidebar = () => {
  const {user} = useAuth()
  const linkClasses = ({ isActive }) =>
    `${isActive ? 'bg-teal-500' : ''} flex items-center space-x-4 py-2.5 px-4 rounded hover:bg-teal-700 transition`;

  return (
    <div className="bg-gray-800 text-white h-screen fixed left-0 top-0 w-64 space-y-2">
      <div className="bg-teal-600 h-12 flex items-center justify-center">
        <h3 className="text-2xl text-center font-bold">Employee MS</h3>
      </div>
      <div>
        <NavLink to="/employee-dashboard" className={linkClasses} end>
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to={`/employee-dashboard/profile/${user._id}`} className={linkClasses}>
          <FaUsers />
          <span>My Profile</span>
        </NavLink>
        <NavLink to={`/employee-dashboard/leaves/${user._id}`} className={linkClasses}>
          <FaBuilding />
          <span>Leaves</span>
        </NavLink>
        <NavLink to={`/employee-dashboard/salary/${user._id}`} className={linkClasses}>
          <FaCalendarAlt />
          <span>Salary</span>
        </NavLink>
        
        <NavLink to="/employee-dashboard/settings" className={linkClasses}>
          <FaCogs />
          <span>Setting</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
