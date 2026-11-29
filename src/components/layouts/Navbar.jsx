import React, { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { LuSun, LuMoon } from "react-icons/lu";
import SideMenu from "./SideMenu";
import { useTheme } from "../../context/themeContext";

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  return (
    <>
      <header
        className={`h-[68px] flex items-center justify-between gap-5 border-b backdrop-blur-[2px] px-5 sm:px-7 sticky top-0 z-30 transition-colors duration-300 ${
          isDark
            ? "bg-[#1b1f2e] border-[#2a2f45]"
            : "bg-white border-gray-200/70"
        }`}
      >
        <div className="flex items-center gap-4">
          <button
            type="button"
            className={`block lg:hidden cursor-pointer ${
              isDark ? "text-gray-300 hover:text-white" : "text-gray-800"
            }`}
            onClick={() => setOpenSideMenu((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {openSideMenu ? (
              <HiOutlineX className="text-2xl" />
            ) : (
              <HiOutlineMenu className="text-2xl" />
            )}
          </button>
          <h2
            className={`text-lg font-medium tracking-tight ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Task Manager
          </h2>
        </div>

        {/* Dark mode toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className={`w-9 h-9 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
            isDark
              ? "bg-[#252a40] text-yellow-400 hover:bg-[#2f3550]"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? (
            <LuSun className="text-lg" />
          ) : (
            <LuMoon className="text-lg" />
          )}
        </button>
      </header>

      {/* Mobile Drawer */}
      {openSideMenu && (
        <div className="fixed inset-0 top-[68px] z-40 lg:hidden flex">
          <div className="relative z-10 h-full">
            <SideMenu
              activeMenu={activeMenu}
              onClose={() => setOpenSideMenu(false)}
              isMobileDrawer
            />
          </div>
          <div
            className="flex-1 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setOpenSideMenu(false)}
          />
        </div>
      )}
    </>
  );
};

export default Navbar;