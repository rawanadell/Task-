import React, { useState } from 'react';
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { LuSun, LuMoon } from "react-icons/lu";
import SideMenu from './SideMenu';
import { useTheme } from '../../context/themeContext';

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className={`flex items-center justify-between gap-5 border-b backdrop-blur-[2px] py-4 px-7 sticky top-0 z-30 transition-colors duration-300 ${
      isDark
        ? "bg-[#1e2130] border-[#2d3148]"
        : "bg-white border-gray-200/50"
    }`}>
      <div className="flex items-center gap-4">
        <button
          className={`block lg:hidden ${isDark ? "text-gray-300" : "text-black"}`}
          onClick={() => setOpenSideMenu(!openSideMenu)}
        >
          {openSideMenu
            ? <HiOutlineX className="text-2xl" />
            : <HiOutlineMenu className="text-2xl" />
          }
        </button>
        <h2 className={`text-lg font-medium ${isDark ? "text-white" : "text-black"}`}>
          Task Manager
        </h2>
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={toggleTheme}
        className={`w-9 h-9 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
          isDark
            ? "bg-[#252840] text-yellow-400 hover:bg-[#2d3148]"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        {isDark ? <LuSun className="text-lg" /> : <LuMoon className="text-lg" />}
      </button>

      {openSideMenu && (
        <div className="fixed top-[61px] -ml-4 bg-white dark:bg-[#1e2130]">
          <SideMenu activeMenu={activeMenu} />
        </div>
      )}
    </div>
  );
};

export default Navbar;
