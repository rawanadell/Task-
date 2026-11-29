import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "../components/layouts/DashboardLayout";
import { getTaskById, updateTaskStatus, updateTaskChecklist } from "../utils/taskStore";
import moment from "moment";
import toast from "react-hot-toast";
import { LuArrowLeft, LuPaperclip, LuPencil } from "react-icons/lu";
import Progress from "../components/Progress";

const STATUS_OPTIONS = ["Pending", "In Progress", "Completed"];

const STATUS_COLOR = {
  "Pending":     "text-violet-600 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/60 border-violet-200 dark:border-violet-800/70",
  "In Progress": "text-cyan-600 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-800/70",
  "Completed":   "text-lime-700 dark:text-lime-300 bg-lime-50 dark:bg-lime-950/60 border-lime-200 dark:border-lime-800/70",
};

const PRIORITY_COLOR = {
  "Low":    "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/70",
  "Medium": "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/70",
  "High":   "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/70",
};

const TaskDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { taskId } = location.state || {};
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!taskId) { navigate("/tasks"); return; }
    getTaskById(taskId).then((t) => { setTask(t); setLoading(false); });
  }, [taskId]);

  // ── change status ─────────────────────────────────────────
  const handleStatusChange = async (newStatus) => {
    const updated = await updateTaskStatus(taskId, newStatus);
    setTask(updated);
    toast.success(`Status updated to "${newStatus}"`);
  };

  // ── toggle todo item ──────────────────────────────────────
  const handleToggleTodo = async (index) => {
    const updatedChecklist = task.todoChecklist.map((item, i) =>
      i === index ? { ...item, completed: !item.completed } : item
    );
    const updated = await updateTaskChecklist(taskId, updatedChecklist);
    setTask(updated);
  };

  if (loading) return (
    <DashboardLayout activeMenu="Manage Tasks">
      <div className="flex items-center justify-center mt-20 text-gray-400 dark:text-slate-400">
        Loading...
      </div>
    </DashboardLayout>
  );

  if (!task) return (
    <DashboardLayout activeMenu="Manage Tasks">
      <div className="flex items-center justify-center mt-20 text-gray-400 dark:text-slate-400">
        Task not found.
      </div>
    </DashboardLayout>
  );

  const completedCount = (task.todoChecklist || []).filter((i) => i.completed).length;
  const totalCount = task.todoChecklist?.length || 0;

  return (
    <DashboardLayout activeMenu="Manage Tasks">
      <div className="mt-5 max-w-3xl">

        {/* Back button */}
        <div className="flex items-center justify-between mb-5">
          <button
            className="flex items-center gap-2 text-sm text-gray-500 dark:text-slate-400 hover:text-primary dark:hover:text-blue-400 transition-colors cursor-pointer"
            onClick={() => navigate("/tasks")}
          >
            <LuArrowLeft /> Back to Tasks
          </button>
          <button
            className="flex items-center gap-1.5 text-[13px] font-medium text-primary dark:text-blue-300 bg-blue-50 dark:bg-[#252840] rounded px-3 py-1.5 border border-blue-100 dark:border-[#2d3148] hover:border-blue-300 dark:hover:border-blue-500/50 transition-colors cursor-pointer"
            onClick={() => navigate("/create-task", { state: { taskId } })}
          >
            <LuPencil className="text-sm" /> Edit Task
          </button>
        </div>

        <div className="form-card">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-slate-100">
                {task.title}
              </h2>
              <p className="text-xs text-gray-400 dark:text-slate-400 mt-1">
                Created {moment(task.createdAt).format("Do MMM YYYY")} ·{" "}
                Due {moment(task.dueDate).format("Do MMM YYYY")}
              </p>
            </div>

            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[11px] font-medium px-3 py-1 rounded border ${PRIORITY_COLOR[task.priority] || ""}`}>
                {task.priority} Priority
              </span>
              <span className={`text-[11px] font-medium px-3 py-1 rounded border ${STATUS_COLOR[task.status] || ""}`}>
                {task.status}
              </span>
            </div>
          </div>

          {/* Description */}
          {task.description && (
            <div className="mb-5">
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">
                Description
              </h4>
              <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
                {task.description}
              </p>
            </div>
          )}

          {/* Progress */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
                Progress
              </h4>
              <span className="text-xs text-gray-500 dark:text-slate-400">
                {completedCount}/{totalCount} done
              </span>
            </div>
            <Progress progress={task.progress || 0} status={task.status} />
          </div>

          {/* Change Status */}
          <div className="mb-6">
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">
              Change Status
            </h4>
            <div className="flex gap-2 flex-wrap">
              {STATUS_OPTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-all cursor-pointer ${
                    task.status === s
                      ? STATUS_COLOR[s] + " border-current"
                      : "text-gray-500 dark:text-slate-400 bg-gray-50 dark:bg-[#252840] border-gray-200 dark:border-[#2d3148] hover:border-gray-400 dark:hover:border-slate-500"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Todo Checklist */}
          {totalCount > 0 && (
            <div className="mb-5">
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">
                Checklist
              </h4>
              <div className="space-y-2">
                {task.todoChecklist.map((item, index) => (
                  <div
                    key={item._id || index}
                    className="flex items-center gap-3 bg-gray-50 dark:bg-[#252840] px-3 py-2.5 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-[#2c304d] transition-colors"
                    onClick={() => handleToggleTodo(index)}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                      item.completed
                        ? "bg-primary border-primary"
                        : "border-gray-300 dark:border-slate-500"
                    }`}>
                      {item.completed && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm ${
                      item.completed
                        ? "line-through text-gray-400 dark:text-slate-500"
                        : "text-gray-700 dark:text-slate-200"
                    }`}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Attachments */}
          {task.attachments?.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">
                Attachments
              </h4>
              <div className="space-y-2">
                {task.attachments.map((att, i) => {
                  const name = typeof att === "string" ? att : att.name;
                  const url  = typeof att === "string" ? att : att.url;
                  return (
                    <a
                      key={i}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-blue-50 dark:bg-[#252840] px-3 py-2 rounded-lg text-sm text-primary dark:text-blue-300 hover:underline"
                    >
                      <LuPaperclip className="shrink-0" /> {name}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TaskDetails;