import React, { useEffect, useState, useContext } from "react";
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { useNavigate, useLocation } from "react-router-dom";
import TaskStatusTabs from "../../components/TaskStatusTabs";
import TaskCard from "../../components/cards/TaskCard";
import { getTasks, getStatusSummary } from "../../utils/taskStore";
import { UserContext } from "../../context/userContext";
import { LuSearch, LuArrowUpDown } from "react-icons/lu";

const SORT_OPTIONS = [
  { label: "Newest",        value: "newest" },
  { label: "Oldest",        value: "oldest" },
  { label: "High Priority", value: "high" },
  { label: "Due Date",      value: "due" },
];

const ManageTasks = () => {
  const [allTasks, setAllTasks]         = useState([]);
  const [tabs, setTabs]                 = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch]             = useState("");
  const [sort, setSort]                 = useState("newest");
  const [showSort, setShowSort]         = useState(false);
  const { user }                        = useContext(UserContext);
  const navigate                        = useNavigate();
  const location                        = useLocation();

  const loadTasks = async () => {
    const tasks = await getTasks(filterStatus);
    setAllTasks(tasks);
    const summary = await getStatusSummary();
    setTabs([
      { label: "All",         count: summary.all },
      { label: "Pending",     count: summary.pendingTasks },
      { label: "In Progress", count: summary.inProgressTasks },
      { label: "Completed",   count: summary.completedTasks },
    ]);
  };

  useEffect(() => {
    if (user) loadTasks();
  }, [filterStatus, user, location.key]);

  // ── filter by search ──────────────────────────────────────────
  const filtered = allTasks.filter((t) =>
    t.title?.toLowerCase().includes(search.toLowerCase()) ||
    t.description?.toLowerCase().includes(search.toLowerCase())
  );

  // ── sort ──────────────────────────────────────────────────────
  const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 };

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case "oldest":
        return new Date(a.createdAt) - new Date(b.createdAt);
      case "high":
        return (PRIORITY_ORDER[a.priority] ?? 3) - (PRIORITY_ORDER[b.priority] ?? 3);
      case "due":
        return new Date(a.dueDate) - new Date(b.dueDate);
      default: // newest
        return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  return (
    <DashboardLayout activeMenu="Manage Tasks">
      <div className="my-5">

        {/* ── Top bar ── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
          <h2 className="text-xl font-medium text-gray-900 dark:text-slate-100">
            My Tasks
          </h2>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Search */}
            <div className="flex items-center gap-2 bg-white dark:bg-[#1e2130] border border-gray-200 dark:border-[#2d3148] rounded-lg px-3 py-2 w-56 transition-colors">
              <LuSearch className="text-gray-400 dark:text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={({ target }) => setSearch(target.value)}
                className="text-sm text-gray-700 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 outline-none w-full bg-transparent"
              />
            </div>

            {/* Sort */}
            <div className="relative">
              <button
                className="flex items-center gap-2 bg-white dark:bg-[#1e2130] border border-gray-200 dark:border-[#2d3148] rounded-lg px-3 py-2 text-sm text-gray-600 dark:text-slate-200 hover:border-primary dark:hover:border-blue-400 transition-colors cursor-pointer"
                onClick={() => setShowSort((v) => !v)}
              >
                <LuArrowUpDown className="text-gray-400 dark:text-slate-400" />
                {SORT_OPTIONS.find((o) => o.value === sort)?.label}
              </button>

              {showSort && (
                <div className="absolute right-0 top-10 bg-white dark:bg-[#252840] border border-gray-100 dark:border-[#2d3148] rounded-xl shadow-lg z-10 w-44 py-1">
                  {SORT_OPTIONS.map((o) => (
                    <button
                      key={o.value}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer ${
                        sort === o.value
                          ? "text-primary dark:text-blue-300 font-medium bg-blue-50/60 dark:bg-[#1e3a5f]/60"
                          : "text-gray-600 dark:text-slate-300 hover:bg-blue-50 hover:text-primary dark:hover:bg-[#1e3a5f] dark:hover:text-blue-300"
                      }`}
                      onClick={() => { setSort(o.value); setShowSort(false); }}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Status tabs ── */}
        {tabs?.[0]?.count > 0 && (
          <div className="mb-4">
            <TaskStatusTabs tabs={tabs} activeTab={filterStatus} setActiveTab={setFilterStatus} />
          </div>
        )}

        {/* ── Tasks grid ── */}
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-gray-400 dark:text-slate-400">
            <p className="text-lg font-medium">
              {search ? "No tasks match your search." : "No tasks yet"}
            </p>
            {!search && <p className="text-sm mt-1">Click "Create Task" to add your first task.</p>}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            {sorted.map((item) => (
              <TaskCard
                key={item._id}
                title={item.title}
                description={item.description}
                priority={item.priority}
                status={item.status}
                progress={item.progress}
                createdAt={item.createdAt}
                dueDate={item.dueDate}
                assignedTo={item.assignedTo?.map((u) => u.profileImageUrl)}
                attachmentCount={item.attachments?.length || 0}
                completedTodoCount={item.completedTodoCount || 0}
                todoChecklist={item.todoChecklist || []}
                onClick={() => navigate('/task-details', { state: { taskId: item._id } })}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ManageTasks;