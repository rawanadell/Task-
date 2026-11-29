import React, { useContext, useEffect, useState } from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { PRIORITY_DATA } from '../../utils/data';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import { LuTrash2 } from 'react-icons/lu';
import SelectDropDown from '../../components/inputs/SelectDropDown';
import TodoListInput from '../../components/inputs/TodoListInput';
import AddAttachmentsInput from '../../components/inputs/AddAttachmentsInput';
import Modal from '../../components/Modal';
import DeleteAlert from '../../components/DeleteAlert';
import { createTask, updateTask, deleteTask, getTaskById } from '../../utils/taskStore';
import { UserContext } from '../../context/userContext';

const CreateTask = () => {
  const location = useLocation();
  const { taskId } = location.state || {};
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  const [taskData, setTaskData] = useState({
    title: "", description: "", priority: "Low",
    dueDate: null, todoChecklist: [], attachments: [],
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState(false);

  const handleValueChange = (key, value) =>
    setTaskData((prev) => ({ ...prev, [key]: value }));

  const clearData = () =>
    setTaskData({ title: "", description: "", priority: "Low", dueDate: null, todoChecklist: [], attachments: [] });

  const handleSubmit = async () => {
    setError(null);
    if (!taskData.title.trim())          { setError("Title is required.");             return; }
    if (!taskData.description.trim())    { setError("Description is required.");       return; }
    if (!taskData.dueDate)               { setError("Due date is required.");           return; }
    if (!taskData.todoChecklist?.length) { setError("Add at least one todo item.");    return; }

    setLoading(true);
    try {
      if (taskId) {
        await updateTask(taskId, taskData);
        toast.success("Task updated successfully");
        navigate('/tasks');
      } else {
        await createTask(taskData, user);
        toast.success("Task created successfully");
        clearData();
      }
    } catch (e) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    await deleteTask(taskId);
    setOpenDeleteAlert(false);
    toast.success("Task deleted successfully");
    navigate('/tasks');
  };

  useEffect(() => {
    if (taskId) {
      getTaskById(taskId).then((task) => {
        if (task) {
          setTaskData({
            title: task.title,
            description: task.description,
            priority: task.priority,
            dueDate: task.dueDate ? moment(task.dueDate).format("YYYY-MM-DD") : null,
            todoChecklist: task.todoChecklist || [],
            attachments: task.attachments || [],
          });
        }
      });
    }
  }, [taskId]);

  const labelClass = "text-xs font-medium text-slate-600 dark:text-slate-300";

  return (
    <DashboardLayout activeMenu="Create Task">
      <div className="mt-5">
        <div className="grid grid-cols-1 md:grid-cols-4 mt-4">
          <div className="form-card col-span-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-medium text-gray-900 dark:text-slate-100">
                {taskId ? "Update Task" : "Create Task"}
              </h2>
              {taskId && (
                <button
                  className="flex items-center gap-1.5 text-[13px] font-medium text-rose-600 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 rounded px-2.5 py-1 border border-rose-200 dark:border-rose-800/70 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
                  onClick={() => setOpenDeleteAlert(true)}
                >
                  <LuTrash2 className="text-base" /> Delete
                </button>
              )}
            </div>

            <div className="mt-4">
              <label className={labelClass}>Task Title</label>
              <input
                placeholder="e.g. Design homepage"
                className="form-input"
                value={taskData.title}
                onChange={({ target }) => handleValueChange("title", target.value)}
              />
            </div>

            <div className="mt-3">
              <label className={labelClass}>Description</label>
              <textarea
                placeholder="Describe the task"
                className="form-input"
                rows={4}
                value={taskData.description}
                onChange={({ target }) => handleValueChange("description", target.value)}
              />
            </div>

            <div className="grid grid-cols-12 gap-4 mt-2">
              <div className="col-span-6 md:col-span-4">
                <label className={labelClass}>Priority</label>
                <SelectDropDown
                  options={PRIORITY_DATA}
                  value={taskData.priority}
                  onChange={(value) => handleValueChange("priority", value)}
                  placeholder="Select Priority"
                />
              </div>
              <div className="col-span-6 md:col-span-4">
                <label className={labelClass}>Due Date</label>
                <input
                  className="form-input dark:[color-scheme:dark]"
                  value={taskData.dueDate || ""}
                  type="date"
                  onChange={({ target }) => handleValueChange("dueDate", target.value)}
                />
              </div>
            </div>

            <div className="mt-3">
              <label className={labelClass}>TODO Checklist</label>
              <TodoListInput
                todoList={taskData.todoChecklist}
                setTodoList={(value) => handleValueChange("todoChecklist", value)}
              />
            </div>

            <div className="mt-3">
              <label className={labelClass}>Add Attachments</label>
              <AddAttachmentsInput
                attachments={taskData.attachments}
                setAttachments={(value) => handleValueChange("attachments", value)}
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-500 dark:text-rose-400 mt-5">
                {error}
              </p>
            )}

            <div className="flex justify-end mt-7">
              <button className="add-btn" onClick={handleSubmit} disabled={loading}>
                {taskId ? "UPDATE TASK" : "CREATE TASK"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={openDeleteAlert} onClose={() => setOpenDeleteAlert(false)} title="Delete Task">
        <DeleteAlert content="Are you sure you want to delete this task?" onDelete={handleDelete} />
      </Modal>
    </DashboardLayout>
  );
};

export default CreateTask;