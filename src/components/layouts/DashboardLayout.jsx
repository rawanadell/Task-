import React, { useContext } from "react";
import { UserContext } from "../../context/userContext";
import SideMenu from "./SideMenu";
import Navbar from "./Navbar";
import { useTheme } from "../../context/themeContext";

const DashboardLayout = ({ children, activeMenu }) => {
  const { user } = useContext(UserContext);
  const { isDark } = useTheme();

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isDark ? "bg-[#161926] text-gray-100" : "bg-gray-50/70 text-gray-900"
      }`}
    >
      <Navbar activeMenu={activeMenu} />

      {user && (
        <div className="flex flex-1 items-stretch">
          <div className="hidden lg:block shrink-0">
            <SideMenu activeMenu={activeMenu} />
          </div>

          <main className="grow min-w-0 p-4 sm:p-6">{children}</main>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;