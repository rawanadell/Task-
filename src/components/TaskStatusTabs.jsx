import React from "react";

const TaskStatusTabs = ({ tabs, activeTab, setActiveTab }) => {
  return (
    <div className="my-2">
      <div className="flex flex-wrap">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.label;

          return (
            <button
              key={tab.label}
              className={`relative px-3 md:px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? "text-primary dark:text-blue-400"
                  : "text-gray-500 hover:text-gray-700 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
              onClick={() => setActiveTab(tab.label)}
            >
              <div className="flex items-center">
                <span className="text-xs">{tab.label}</span>
                <span
                  className={`text-xs ml-2 px-2 py-0.5 rounded-full transition-colors ${
                    isActive
                      ? "bg-primary text-white"
                      : "bg-gray-200/70 text-gray-600 dark:bg-[#252840] dark:text-slate-300"
                  }`}
                >
                  {tab.count}
                </span>
              </div>
              {isActive && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary dark:bg-blue-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TaskStatusTabs;