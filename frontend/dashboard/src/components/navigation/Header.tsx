import React from 'react';
import { Bars3Icon, BellIcon } from '@heroicons/react/24/outline';
import { MagnifyingGlassIcon } from '@heroicons/react/20/solid';

interface HeaderProps {
  onMenuButtonClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuButtonClick }) => {
  return (
    <header className="bg-white shadow-sm z-10">
      <div className="h-16 px-4 flex items-center justify-between">
        {/* Left: Menu button (mobile) and search */}
        <div className="flex items-center space-x-4">
          <button
            type="button"
            className="md:hidden text-gray-500 hover:text-gray-700 focus:outline-none"
            onClick={onMenuButtonClick}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
          
          <div className="hidden md:flex items-center rounded-md bg-gray-100 px-3 py-1.5">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="ml-2 bg-transparent border-none focus:outline-none focus:ring-0 text-sm text-gray-700 placeholder-gray-400 w-56"
            />
          </div>
        </div>

        {/* Right: Notifications and profile */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button
            type="button"
            className="relative p-1 rounded-full text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            <BellIcon className="h-6 w-6" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {/* Time range selector */}
          <div className="hidden sm:block">
            <select 
              className="text-sm border-gray-300 rounded-md focus:border-indigo-500 focus:ring-indigo-500"
              defaultValue="last7days"
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="last7days">Last 7 days</option>
              <option value="last30days">Last 30 days</option>
              <option value="thisMonth">This month</option>
              <option value="lastMonth">Last month</option>
              <option value="custom">Custom range</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;