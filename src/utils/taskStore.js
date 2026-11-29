// ─── taskStore.js ───────────────────────────────────────────────
// Per-device isolated localStorage "database" using a unique deviceId
// ────────────────────────────────────────────────────────────────

const DEVICE_ID_KEY = "tm_device_id_v1";
const ACTIVE_USER_KEY = "tm_active_user";
const USERS_STORAGE_KEY = "tm_users_v1";
const TASKS_STORAGE_KEY = "tm_tasks_v1";

// ── helpers ──────────────────────────────────────────────────────
export const uuid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);

const now = () => new Date().toISOString();

export const getDeviceId = () => {
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = "dev_" + uuid();
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
};

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(fallback) && !Array.isArray(parsed) ? fallback : parsed;
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn("localStorage write failed:", err);
  }
};

const getUsersList = () => readJson(USERS_STORAGE_KEY, []);
const setUsersList = (users) => writeJson(USERS_STORAGE_KEY, users);

const getTasksList = () => readJson(TASKS_STORAGE_KEY, []);
const setTasksList = (tasks) => writeJson(TASKS_STORAGE_KEY, tasks);

// ── active user (per device) ─────────────────────────────────────
export const getActiveUserId = () =>
  localStorage.getItem(ACTIVE_USER_KEY) || null;

export const setActiveUser = (userId) => {
  if (!userId) {
    clearActiveUser();
    return;
  }
  localStorage.setItem(ACTIVE_USER_KEY, userId);
};

export const clearActiveUser = () => {
  localStorage.removeItem(ACTIVE_USER_KEY);
};

// ── users (filtered by current deviceId) ─────────────────────────
export const getAllUsers = async () => {
  const deviceId = getDeviceId();
  return getUsersList().filter((u) => u.deviceId === deviceId);
};

export const getUser = async () => {
  const id = getActiveUserId();
  if (!id) return null;
  const users = await getAllUsers();
  return users.find((u) => u._id === id) || null;
};

export const createProfile = async (data) => {
  const deviceId = getDeviceId();
  const users = getUsersList();
  const newUser = {
    _id: uuid(),
    deviceId,
    name: data.name || "",
    profileImageUrl: data.profileImageUrl || "",
    createdAt: now(),
  };
  setUsersList([...users, newUser]);
  return { ...newUser };
};

export const updateProfile = async (userId, data) => {
  const deviceId = getDeviceId();
  const users = getUsersList();
  let updatedUser = null;

  const nextUsers = users.map((u) => {
    if (u._id !== userId || u.deviceId !== deviceId) return u;
    updatedUser = { ...u, ...data };
    return updatedUser;
  });

  setUsersList(nextUsers);
  return updatedUser;
};

export const deleteProfile = async (userId) => {
  const deviceId = getDeviceId();
  const users = getUsersList().filter(
    (u) => !(u._id === userId && u.deviceId === deviceId)
  );
  setUsersList(users);

  const remainingTasks = getTasksList().filter(
    (t) => !(t.userId === userId && t.deviceId === deviceId)
  );
  setTasksList(remainingTasks);

  if (getActiveUserId() === userId) {
    clearActiveUser();
  }
};

export const saveUser = async (data) => {
  const id = getActiveUserId();
  if (!id) return null;
  return await updateProfile(id, data);
};

// ── tasks (filtered by current deviceId + active userId) ─────────
export const getTasks = async (statusFilter = "") => {
  const deviceId = getDeviceId();
  const userId = getActiveUserId();
  if (!userId) return [];

  let tasks = getTasksList()
    .filter((t) => t.deviceId === deviceId && t.userId === userId)
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

  if (statusFilter && statusFilter !== "All") {
    tasks = tasks.filter((t) => t.status === statusFilter);
  }

  return tasks.map((t) => ({
    ...t,
    completedTodoCount: (t.todoChecklist || []).filter((i) => i.completed).length,
  }));
};

export const getTaskById = async (id) => {
  const deviceId = getDeviceId();
  const tasks = getTasksList();
  return tasks.find((t) => t._id === id && t.deviceId === deviceId) || null;
};

export const createTask = async (data, user) => {
  const deviceId = getDeviceId();
  const userId = getActiveUserId();
  if (!userId) return null;

  const newTask = {
    _id: uuid(),
    deviceId,
    userId,
    title: data.title || "",
    description: data.description || "",
    priority: data.priority || "Low",
    status: "Pending",
    dueDate: data.dueDate || null,
    assignedTo: user
      ? [
          {
            _id: user._id,
            name: user.name,
            profileImageUrl: user.profileImageUrl || "",
          },
        ]
      : [],
    attachments: data.attachments || [],
    todoChecklist: (data.todoChecklist || []).map((item) => ({
      _id: uuid(),
      text: typeof item === "string" ? item : item.text,
      completed: false,
    })),
    progress: 0,
    createdAt: now(),
    updatedAt: now(),
  };

  const tasks = getTasksList();
  setTasksList([newTask, ...tasks]);
  return { ...newTask };
};

export const updateTask = async (id, data) => {
  const deviceId = getDeviceId();
  const tasks = getTasksList();
  const existingTask = tasks.find((t) => t._id === id && t.deviceId === deviceId);
  if (!existingTask) return null;

  const todoChecklist = (data.todoChecklist || existingTask.todoChecklist || []).map(
    (item) => {
      const text = typeof item === "string" ? item : item.text;
      const prev = (existingTask.todoChecklist || []).find((e) => e.text === text);
      return {
        _id: prev?._id || uuid(),
        text,
        completed: prev?.completed || false,
      };
    }
  );

  const completedCount = todoChecklist.filter((i) => i.completed).length;
  const progress =
    todoChecklist.length > 0
      ? Math.round((completedCount / todoChecklist.length) * 100)
      : 0;

  const updatedTask = {
    ...existingTask,
    title: data.title ?? existingTask.title,
    description: data.description ?? existingTask.description,
    priority: data.priority ?? existingTask.priority,
    status: data.status ?? existingTask.status,
    dueDate: data.dueDate ?? existingTask.dueDate,
    attachments: data.attachments ?? existingTask.attachments,
    todoChecklist,
    progress,
    updatedAt: now(),
  };

  setTasksList(tasks.map((t) => (t._id === id ? updatedTask : t)));
  return { ...updatedTask };
};

export const updateTaskStatus = async (id, status) => {
  const deviceId = getDeviceId();
  const tasks = getTasksList();
  const existingTask = tasks.find((t) => t._id === id && t.deviceId === deviceId);
  if (!existingTask) return null;

  const todoChecklist =
    status === "Completed"
      ? (existingTask.todoChecklist || []).map((i) => ({ ...i, completed: true }))
      : existingTask.todoChecklist;
  const progress = status === "Completed" ? 100 : existingTask.progress;

  const updatedTask = {
    ...existingTask,
    status,
    todoChecklist,
    progress,
    updatedAt: now(),
  };

  setTasksList(tasks.map((t) => (t._id === id ? updatedTask : t)));
  return { ...updatedTask };
};

export const updateTaskChecklist = async (id, checklist) => {
  const deviceId = getDeviceId();
  const tasks = getTasksList();
  const existingTask = tasks.find((t) => t._id === id && t.deviceId === deviceId);
  if (!existingTask) return null;

  const completedCount = checklist.filter((i) => i.completed).length;
  const progress =
    checklist.length > 0
      ? Math.round((completedCount / checklist.length) * 100)
      : 0;
  const status =
    progress === 100 ? "Completed" : progress > 0 ? "In Progress" : "Pending";

  const updatedTask = {
    ...existingTask,
    todoChecklist: checklist,
    progress,
    status,
    updatedAt: now(),
  };

  setTasksList(tasks.map((t) => (t._id === id ? updatedTask : t)));
  return { ...updatedTask };
};

export const deleteTask = async (id) => {
  const deviceId = getDeviceId();
  const tasks = getTasksList().filter(
    (t) => !(t._id === id && t.deviceId === deviceId)
  );
  setTasksList(tasks);
};

// ── dashboard data ────────────────────────────────────────────────
export const getDashboardData = async () => {
  const all = await getTasks();
  const byStatus = (s) => all.filter((t) => t.status === s).length;
  const byPriority = (p) => all.filter((t) => t.priority === p).length;

  return {
    charts: {
      taskDistribution: {
        All: all.length,
        Pending: byStatus("Pending"),
        InProgress: byStatus("In Progress"),
        Completed: byStatus("Completed"),
      },
      taskPriorityLevels: {
        Low: byPriority("Low"),
        Medium: byPriority("Medium"),
        High: byPriority("High"),
      },
    },
    recentTasks: all.slice(0, 5),
  };
};

export const getStatusSummary = async () => {
  const all = await getTasks();
  return {
    all: all.length,
    pendingTasks: all.filter((t) => t.status === "Pending").length,
    inProgressTasks: all.filter((t) => t.status === "In Progress").length,
    completedTasks: all.filter((t) => t.status === "Completed").length,
  };
};