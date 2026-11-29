import React, { useContext } from "react";
import { UserContext } from "../../context/userContext";
import { useNavigate } from "react-router-dom";
import { SIDE_MENU_DATA } from "../../utils/data";
import { LuPencil, LuRepeat } from "react-icons/lu";
import { useTheme } from "../../context/themeContext";

const SideMenu = ({ activeMenu, onClose }) => {
  const { user, clearUser } = useContext(UserContext);
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  const handleSwitchProfile = () => {
    clearUser();
    if (onClose) onClose();
    navigate("/select-user");
  };

  return (
    <aside
      className={`w-64 max-w-[85vw] h-[calc(100vh-61px)] border-r sticky top-[61px] z-20 flex flex-col justify-between overflow-y-auto transition-colors duration-300 ${
        isDark
          ? "bg-[#1e2130] border-[#2d3148]"
          : "bg-white border-gray-200/70"
      }`}
    >
      <div>
        {/* Profile */}
        <div className="flex flex-col items-center justify-center mb-6 pt-5 px-4">
          <div className="relative">
            {user?.profileImageUrl ? (
              <img
                src={user.profileImageUrl}
                alt="profile"
                className="w-20 h-20 rounded-full object-cover bg-slate-200 ring-2 ring-primary/20"
              />
            ) : (
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold ring-2 ring-primary/20 ${
                  isDark
                    ? "bg-[#252840] text-primary"
                    : "bg-blue-100 text-primary"
                }`}
              >
                {user?.name?.[0]?.toUpperCase() || "?"}
              </div>
            )}
            <button
              type="button"
              onClick={() => handleNavigate("/edit-profile")}
              aria-label="Edit profile"
              className="w-7 h-7 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 shadow cursor-pointer hover:bg-blue-700 transition-colors"
            >
              <LuPencil className="text-xs" />
            </button>
          </div>
          <h5
            className={`font-medium leading-6 mt-3 text-center truncate max-w-full ${
              isDark ? "text-white" : "text-gray-950"
            }`}
          >
            {user?.name || "User"}
          </h5>
        </div>

        {/* Menu items */}
        <nav className="px-2">
          {SIDE_MENU_DATA.map((item, index) => {
            const isActive = activeMenu === item.label;
            return (
              <button
                type="button"
                key={`menu_${item.path || index}`}
                onClick={() => handleNavigate(item.path)}
                className={`w-full flex items-center gap-3.5 text-[15px] py-3 px-4 mb-2 rounded-lg cursor-pointer transition-colors text-left ${
                  isActive
                    ? isDark
                      ? "text-white bg-[#252840] border-r-2 border-primary font-medium"
                      : "text-primary bg-gradient-to-r from-blue-50/70 to-blue-100/60 border-r-2 border-primary font-medium"
                    : isDark
                      ? "text-gray-400 hover:bg-[#252840]/60 hover:text-gray-100"
                      : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900"
                }`}
              >
                <item.icon
                  className={`text-xl shrink-0 ${
                    isActive ? "text-primary" : ""
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Switch profile */}
      <div className="px-2 pt-3 pb-4 border-t border-transparent">
        <button
          type="button"
          onClick={handleSwitchProfile}
          className={`flex items-center gap-3 text-[13px] py-2.5 px-4 rounded-lg cursor-pointer w-full transition-colors ${
            isDark
              ? "text-gray-400 hover:text-white hover:bg-[#252840]"
              : "text-gray-500 hover:text-primary hover:bg-gray-100/80"
          }`}
        >
          <LuRepeat className="text-lg shrink-0" />
          <span className="truncate">Switch Profile</span>
        </button>
      </div>
    </aside>
  );
};

export default SideMenu;