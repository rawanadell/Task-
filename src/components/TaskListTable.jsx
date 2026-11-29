import React from 'react';
import moment from 'moment';

const TaskListTable = ({ tableData }) => {
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 dark:bg-emerald-950/60 text-green-700 dark:text-emerald-300 border border-green-200 dark:border-emerald-800/70';
      case 'Pending':
        return 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/70';
      case 'In Progress':
        return 'bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/70';
      default:
        return 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 border border-gray-200 dark:border-slate-700';
    }
  };

  const getPriorityBadgeColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 dark:bg-rose-950/60 text-red-700 dark:text-rose-300 border border-red-200 dark:border-rose-800/70';
      case 'Medium':
        return 'bg-orange-100 dark:bg-amber-950/60 text-orange-700 dark:text-amber-300 border border-orange-200 dark:border-amber-800/70';
      case 'Low':
        return 'bg-green-100 dark:bg-emerald-950/60 text-green-700 dark:text-emerald-300 border border-green-200 dark:border-emerald-800/70';
      default:
        return 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 border border-gray-200 dark:border-slate-700';
    }
  };

  return (
    <div className="overflow-x-auto p-0 rounded-lg mt-3">
      <table className="min-w-full">
        <thead>
          <tr className="text-left">
            <th className="py-3 px-4 text-gray-800 dark:text-slate-300 font-medium text-[13px]">
              Name
            </th>
            <th className="py-3 px-4 text-gray-800 dark:text-slate-300 font-medium text-[13px]">
              Status
            </th>
            <th className="py-3 px-4 text-gray-800 dark:text-slate-300 font-medium text-[13px]">
              Priority
            </th>
            <th className="py-3 px-4 text-gray-800 dark:text-slate-300 font-medium text-[13px] hidden md:table-cell">
              Created On
            </th>
          </tr>
        </thead>

        <tbody>
          {tableData.map((task) => (
            <tr
              key={task._id}
              className="border-t border-gray-200 dark:border-[#2d3148] hover:bg-gray-50/70 dark:hover:bg-[#252840]/60 transition-colors"
            >
              <td className="py-3.5 px-4 text-gray-700 dark:text-slate-200 text-[13px] line-clamp-1 overflow-hidden">
                {task.title}
              </td>
              <td className="py-4 px-4">
                <span
                  className={`px-2.5 py-1 text-xs font-medium rounded inline-block ${getStatusBadgeColor(
                    task.status
                  )}`}
                >
                  {task.status}
                </span>
              </td>
              <td className="py-4 px-4">
                <span
                  className={`px-2.5 py-1 text-xs font-medium rounded inline-block ${getPriorityBadgeColor(
                    task.priority
                  )}`}
                >
                  {task.priority}
                </span>
              </td>
              <td className="py-4 px-4 text-gray-700 dark:text-slate-400 text-[13px] text-nowrap hidden md:table-cell">
                {task.createdAt ? moment(task.createdAt).format('Do MMM YYYY') : 'N/A'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskListTable;