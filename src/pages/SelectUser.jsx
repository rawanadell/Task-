import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import { getAllUsers, setActiveUser, deleteProfile } from "../utils/taskStore";
import { LuUser, LuPlus, LuTrash2, LuCircleCheck } from "react-icons/lu";

const SelectUser = () => {
  const { switchUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllUsers().then((u) => {
      setUsers(u);
      setLoading(false);
    });
  }, []);

  const handleSelect = async (userId) => {
    setActiveUser(userId);
    await switchUser(userId);
    navigate("/dashboard", { replace: true });
  };

  const handleDelete = async (e, userId) => {
    e.stopPropagation();
    if (!window.confirm("Delete this profile and all its tasks?")) return;
    await deleteProfile(userId);
    setUsers(await getAllUsers());
  };

  const handleCardKeyDown = (e, action) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0f1117] transition-colors">
        <p className="text-gray-400 dark:text-slate-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      <div className="flex flex-col justify-center w-full md:w-[55vw] px-8 sm:px-20 py-14 bg-white dark:bg-[#0f1117] transition-colors">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <LuCircleCheck className="text-white text-lg" />
          </div>
          <span className="text-[15px] font-semibold text-gray-800 dark:text-slate-100 tracking-tight">
            TaskFlow
          </span>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-1">
          Who's using the app?
        </h3>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-8">
          Select your profile to continue.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-sm">
          {users.map((u) => (
            <div
              key={u._id}
              role="button"
              tabIndex={0}
              onClick={() => handleSelect(u._id)}
              onKeyDown={(e) => handleCardKeyDown(e, () => handleSelect(u._id))}
              className="relative flex flex-col items-center gap-2 p-4 rounded-2xl border-2 border-gray-100 dark:border-[#2d3148] bg-white dark:bg-[#1e2130] hover:border-primary dark:hover:border-blue-400 hover:bg-blue-50/40 dark:hover:bg-[#252840] cursor-pointer transition-all group focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <button
                type="button"
                aria-label={`Delete ${u.name}`}
                onClick={(e) => handleDelete(e, u._id)}
                className="absolute top-2 right-2 w-6 h-6 hidden group-hover:flex items-center justify-center bg-red-100 dark:bg-rose-950/80 text-red-500 dark:text-rose-300 rounded-full hover:bg-red-500 hover:text-white transition-all cursor-pointer"
              >
                <LuTrash2 className="text-xs" />
              </button>

              {u.profileImageUrl ? (
                <img
                  src={u.profileImageUrl}
                  alt={u.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-gray-100 dark:border-[#2d3148]"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-[#1e3a5f] flex items-center justify-center">
                  <LuUser className="text-3xl text-primary dark:text-blue-300" />
                </div>
              )}

              <span className="text-sm font-medium text-gray-800 dark:text-slate-200 text-center line-clamp-1">
                {u.name}
              </span>
            </div>
          ))}

          <div
            role="button"
            tabIndex={0}
            onClick={() => navigate("/setup")}
            onKeyDown={(e) => handleCardKeyDown(e, () => navigate("/setup"))}
            className="flex flex-col items-center gap-2 p-4 rounded-2xl border-2 border-dashed border-gray-200 dark:border-[#2d3148] bg-transparent dark:bg-[#1e2130]/50 hover:border-primary dark:hover:border-blue-400 hover:bg-blue-50/40 dark:hover:bg-[#252840] cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-[#252840] flex items-center justify-center">
              <LuPlus className="text-3xl text-gray-400 dark:text-slate-400" />
            </div>
            <span className="text-sm font-medium text-gray-400 dark:text-slate-400">
              Add new
            </span>
          </div>
        </div>
      </div>

      <div className="hidden md:flex flex-col justify-center items-center w-[45vw] min-h-screen bg-gradient-to-br from-[#1368EC] to-[#6B21A8] dark:from-[#0f2c6b] dark:to-[#3b1261] relative overflow-hidden transition-colors">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute bottom-10 -left-16 w-56 h-56 rounded-full bg-white/5" />
        <div className="relative z-10 text-center text-white px-10">
          <h1 className="text-3xl font-bold leading-snug mb-4">
            Your personal<br />task manager.
          </h1>
          <p className="text-white/70 text-sm leading-relaxed max-w-xs mx-auto">
            Each profile has its own tasks — saved to the cloud.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SelectUser;