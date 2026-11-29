import React from "react";
import Progress from "../Progress";
import { LuPaperclip } from "react-icons/lu";
import moment from "moment";
import { useTheme } from "../../context/themeContext";

const TaskCard = ({
  title, description, priority, status, progress,
  createdAt, dueDate, assignedTo, attachmentCount,
  completedTodoCount, todoChecklist, onClick,
}) => {
  const { isDark } = useTheme();

  const getStatusTagColor = () => {
    if (isDark) {
      switch (status) {
        case "In Progress":
          return "text-cyan-300 bg-cyan-950/60 border border-cyan-800/70";
        case "Completed":
          return "text-lime-300 bg-lime-950/60 border border-lime-800/70";
        default:
          return "text-violet-300 bg-violet-950/60 border border-violet-800/70";
      }
    }

    switch (status) {
      case "In Progress":
        return "text-cyan-600 bg-cyan-50 border border-cyan-500/10";
      case "Completed":
        return "text-lime-700 bg-lime-50 border border-lime-500/20";
      default:
        return "text-violet-600 bg-violet-50 border border-violet-500/10";
    }
  };

  const getPriorityTagColor = () => {
    if (isDark) {
      switch (priority) {
        case "Low":
          return "text-emerald-300 bg-emerald-950/60 border border-emerald-800/70";
        case "Medium":
          return "text-amber-300 bg-amber-950/60 border border-amber-800/70";
        default:
          return "text-rose-300 bg-rose-950/60 border border-rose-800/70";
      }
    }

    switch (priority) {
      case "Low":
        return "text-emerald-700 bg-emerald-50 border border-emerald-500/10";
      case "Medium":
        return "text-amber-700 bg-amber-50 border border-amber-500/10";
      default:
        return "text-rose-700 bg-rose-50 border border-rose-500/10";
    }
  };

  return (
    <div
      className={`rounded-xl py-4 shadow-md cursor-pointer transition-colors duration-300 ${
        isDark
          ? "bg-[#1e2130] border border-[#2d3148] shadow-none"
          : "bg-white border border-gray-200/50 shadow-gray-100"
      }`}
      onClick={onClick}
    >
      <div className="flex items-end gap-3 px-4">
        <div className={`text-[11px] font-medium ${getStatusTagColor()} px-4 py-0.5 rounded`}>
          {status}
        </div>
        <div className={`text-[11px] font-medium ${getPriorityTagColor()} px-4 py-0.5 rounded`}>
          {priority} priority
        </div>
      </div>

      <div
        className={`px-4 border-l-[3px] ${
          status === "In Progress"
            ? "border-cyan-500"
            : status === "Completed"
            ? "border-indigo-500"
            : "border-violet-500"
        }`}
      >
        <p className={`text-sm font-medium mt-4 line-clamp-2 ${isDark ? "text-gray-100" : "text-gray-800"}`}>
          {title}
        </p>
        <p className={`text-xs mt-1.5 line-clamp-2 leading-[18px] ${isDark ? "text-gray-400" : "text-gray-500"}`}>
          {description}
        </p>
        <p className={`text-[13px] font-medium mt-2 mb-2 leading-[18px] ${isDark ? "text-gray-400" : "text-gray-700/80"}`}>
          Task Done:{" "}
          <span className={`font-semibold ${isDark ? "text-gray-200" : "text-gray-700"}`}>
            {completedTodoCount}/{todoChecklist?.length || 0}
          </span>
        </p>
        <Progress progress={progress} status={status} />
      </div>

      <div className="px-4">
        <div className="flex items-center justify-between my-1">
          <div>
            <label className={`text-xs ${isDark ? "text-slate-400" : "text-gray-500"}`}>Start Date</label>
            <p className={`text-[13px] font-medium ${isDark ? "text-gray-200" : "text-gray-900"}`}>
              {moment(createdAt).format("Do MMM YYYY")}
            </p>
          </div>
          <div>
            <label className={`text-xs ${isDark ? "text-slate-400" : "text-gray-500"}`}>Due Date</label>
            <p className={`text-[13px] font-medium ${isDark ? "text-gray-200" : "text-gray-900"}`}>
              {moment(dueDate).format("Do MMM YYYY")}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          {assignedTo?.[0] && (
            <img
              src={assignedTo[0]}
              alt="Assigned"
              className={`w-9 h-9 rounded-full border-2 object-cover ${
                isDark ? "border-[#2d3148]" : "border-white"
              }`}
            />
          )}
          {attachmentCount > 0 && (
            <div
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg ${
                isDark ? "bg-[#252840]" : "bg-blue-50"
              }`}
            >
              <LuPaperclip className="text-primary" />
              <span className={`text-xs ${isDark ? "text-gray-300" : "text-gray-900"}`}>
                {attachmentCount}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;