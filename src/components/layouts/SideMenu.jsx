import React, { useContext } from 'react';
import { UserContext } from '../../context/userContext';
import { useNavigate } from 'react-router-dom';
import { SIDE_MENU_DATA } from '../../utils/data';
import { LuPencil, LuRepeat } from 'react-icons/lu';
import { useTheme } from '../../context/themeContext';

const SideMenu = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const handleSwitchProfile = () => {
    clearUser();
    navigate("/select-user");
  };

  return (
    <div className={`w-64 h-[calc(100vh-61px)] border-r sticky top-[61px] z-20 flex flex-col transition-colors duration-300 ${
      isDark ? "bg-[#1e2130] border-[#2d3148]" : "bg-white border-gray-200/50"
    }`}>

      {/* Profile */}
      <div className="flex flex-col items-center justify-center mb-7 pt-5">
        <div className="relative">
          {user?.profileImageUrl ? (
            <img src={user.profileImageUrl} alt="profile"
              className="w-20 h-20 rounded-full object-cover bg-slate-200" />
          ) : (
            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold ${
              isDark ? "bg-[#252840] text-primary" : "bg-blue-100 text-primary"
            }`}>
              {user?.name?.[0]?.toUpperCase() || "?"}
            </div>
          )}
          <button onClick={() => navigate('/edit-profile')}
            className="w-7 h-7 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 shadow cursor-pointer hover:bg-blue-700">
            <LuPencil className="text-xs" />
          </button>
        </div>
        <h5 className={`font-medium leading-6 mt-3 ${isDark ? "text-white" : "text-gray-950"}`}>
          {user?.name || ""}
        </h5>
      </div>

      {/* Menu items */}
      <div className="flex-1">
        {SIDE_MENU_DATA.map((item, index) => (
          <button key={`menu_${index}`}
            className={`w-full flex items-center gap-4 text-[15px] py-3 px-6 mb-3 cursor-pointer transition-colors ${
              activeMenu === item.label
                ? "text-primary bg-gradient-to-r from-blue-50/40 to-blue-100/50 border-r-2 border-primary"
                : isDark
                  ? "text-gray-400 hover:bg-[#252840] hover:text-white"
                  : "text-gray-600 hover:bg-gray-50"
            }`}
            onClick={() => navigate(item.path)}
          >
            <item.icon className="text-xl" />
            {item.label}
          </button>
        ))}
      </div>

      {/* Switch profile */}
      <button onClick={handleSwitchProfile}
        className={`flex items-center gap-3 text-[13px] py-3 px-6 mb-4 cursor-pointer w-full transition-colors ${
          isDark
            ? "text-gray-500 hover:text-primary hover:bg-[#252840]"
            : "text-gray-500 hover:text-primary hover:bg-gray-50"
        }`}>
        <LuRepeat className="text-lg" />
        Switch Profile
      </button>
    </div>
  );
};

export default SideMenu;
