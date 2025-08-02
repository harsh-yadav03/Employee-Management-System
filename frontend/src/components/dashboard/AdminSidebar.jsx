


import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaBuilding, FaCalendarAlt, FaCogs, FaMoneyBillWave, FaTachometerAlt, FaUsers } from 'react-icons/fa'

const AdminSidebar = () => {
  const linkClasses = ({ isActive }) =>
    `${isActive ? 'bg-teal-500' : ''} flex items-center space-x-4 py-2.5 px-4 rounded hover:bg-teal-700 transition`;

  return (
    <div className="bg-gray-800 text-white h-screen fixed left-0 top-0 w-64 space-y-2">
      <div className="bg-teal-600 h-12 flex items-center justify-center">
        <h3 className="text-2xl text-center font-bold">Employee MS</h3>
      </div>
      <div>
        <NavLink to="/admin-dashboard" className={linkClasses} end>
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/admin-dashboard/employees" className={linkClasses}>
          <FaUsers />
          <span>Employee</span>
        </NavLink>
        <NavLink to="/admin-dashboard/departments" className={linkClasses}>
          <FaBuilding />
          <span>Department</span>
        </NavLink>
        <NavLink to="/admin-dashboard/leaves" className={linkClasses}>
          <FaCalendarAlt />
          <span>Leaves</span>
        </NavLink>
        <NavLink to="/admin-dashboard/salary/add" className={linkClasses}>
          <FaMoneyBillWave />
          <span>Salary</span>
        </NavLink>
        <NavLink to="/admin-dashboard/settings" className={linkClasses}>
          <FaCogs />
          <span>Setting</span>
        </NavLink>
      </div>
    </div>
  );
};

export default AdminSidebar;
