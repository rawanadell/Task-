// ─── taskStore.js ───────────────────────────────────────────────
// Multi-user Firestore "database"
// ────────────────────────────────────────────────────────────────

import { db } from "./firebase";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from "firebase/firestore";

const ACTIVE_USER_KEY = "tm_active_user";

// ── helpers ──────────────────────────────────────────────────────
export const uuid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);

const now = () => new Date().toISOString();

// ── active user (localStorage) ───────────────────────────────────
export const getActiveUserId = () =>
  localStorage.getItem(ACTIVE_USER_KEY) || null;

export const setActiveUser = (userId) => {
  localStorage.setItem(ACTIVE_USER_KEY, userId);
};

export const clearActiveUser = () => {
  localStorage.removeItem(ACTIVE_USER_KEY);
};

// ── users (Firestore) ─────────────────────────────────────────────
export const getAllUsers = async () => {
  const snap = await getDocs(collection(db, "users"));
  return snap.docs.map((d) => ({ _id: d.id, ...d.data() }));
};

export const getUser = async () => {
  const id = getActiveUserId();
  if (!id) return null;
  const snap = await getDoc(doc(db, "users", id));
  if (!snap.exists()) return null;
  return { _id: snap.id, ...snap.data() };
};

export const createProfile = async (data) => {
  const ref = await addDoc(collection(db, "users"), {
    name: data.name || "",
    profileImageUrl: data.profileImageUrl || "",
    createdAt: now(),
  });
  return { _id: ref.id, name: data.name, profileImageUrl: data.profileImageUrl || "" };
};

export const updateProfile = async (userId, data) => {
  const ref = doc(db, "users", userId);
  await updateDoc(ref, data);
  const snap = await getDoc(ref);
  return { _id: snap.id, ...snap.data() };
};

export const deleteProfile = async (userId) => {
  const tasksSnap = await getDocs(
    query(collection(db, "tasks"), where("userId", "==", userId))
  );
  for (const d of tasksSnap.docs) {
    await deleteDoc(doc(db, "tasks", d.id));
  }
  await deleteDoc(doc(db, "users", userId));
  if (getActiveUserId() === userId) clearActiveUser();
};

export const saveUser = async (data) => {
  const id = getActiveUserId();
  if (!id) return null;
  return await updateProfile(id, data);
};

// ── tasks (Firestore) ─────────────────────────────────────────────
export const getTasks = async (statusFilter = "") => {
  const userId = getActiveUserId();
  if (!userId) return [];

  const q = query(
    collection(db, "tasks"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);
  let tasks = snap.docs.map((d) => ({ _id: d.id, ...d.data() }));

  if (statusFilter && statusFilter !== "All") {
    tasks = tasks.filter((t) => t.status === statusFilter);
  }

  return tasks.map((t) => ({
    ...t,
    completedTodoCount: (t.todoChecklist || []).filter((i) => i.completed).length,
  }));
};

export const getTaskById = async (id) => {
  const snap = await getDoc(doc(db, "tasks", id));
  if (!snap.exists()) return null;
  return { _id: snap.id, ...snap.data() };
};

export const createTask = async (data, user) => {
  const userId = getActiveUserId();

  const newTask = {
    userId,
    title: data.title || "",
    description: data.description || "",
    priority: data.priority || "Low",
    status: "Pending",
    dueDate: data.dueDate || null,
    assignedTo: user
      ? [{ _id: user._id, name: user.name, profileImageUrl: user.profileImageUrl || "" }]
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

  const ref = await addDoc(collection(db, "tasks"), newTask);
  return { _id: ref.id, ...newTask };
};

export const updateTask = async (id, data) => {
  const snap = await getDoc(doc(db, "tasks", id));
  if (!snap.exists()) return null;
  const t = { _id: snap.id, ...snap.data() };

  const todoChecklist = (data.todoChecklist || t.todoChecklist || []).map((item) => {
    const text = typeof item === "string" ? item : item.text;
    const existing = (t.todoChecklist || []).find((e) => e.text === text);
    return {
      _id: existing?._id || uuid(),
      text,
      completed: existing?.completed || false,
    };
  });

  const completedCount = todoChecklist.filter((i) => i.completed).length;
  const progress =
    todoChecklist.length > 0
      ? Math.round((completedCount / todoChecklist.length) * 100)
      : 0;

  const updated = {
    title: data.title ?? t.title,
    description: data.description ?? t.description,
    priority: data.priority ?? t.priority,
    status: data.status ?? t.status,
    dueDate: data.dueDate ?? t.dueDate,
    attachments: data.attachments ?? t.attachments,
    todoChecklist,
    progress,
    updatedAt: now(),
  };

  await updateDoc(doc(db, "tasks", id), updated);
  return { ...t, ...updated };
};

export const updateTaskStatus = async (id, status) => {
  const snap = await getDoc(doc(db, "tasks", id));
  if (!snap.exists()) return null;
  const t = snap.data();

  const todoChecklist =
    status === "Completed"
      ? (t.todoChecklist || []).map((i) => ({ ...i, completed: true }))
      : t.todoChecklist;
  const progress = status === "Completed" ? 100 : t.progress;

  const updated = { status, todoChecklist, progress, updatedAt: now() };
  await updateDoc(doc(db, "tasks", id), updated);
  return { _id: id, ...t, ...updated };
};

export const updateTaskChecklist = async (id, checklist) => {
  const snap = await getDoc(doc(db, "tasks", id));
  if (!snap.exists()) return null;

  const completedCount = checklist.filter((i) => i.completed).length;
  const progress =
    checklist.length > 0
      ? Math.round((completedCount / checklist.length) * 100)
      : 0;
  const status =
    progress === 100 ? "Completed" : progress > 0 ? "In Progress" : "Pending";

  const updated = { todoChecklist: checklist, progress, status, updatedAt: now() };
  await updateDoc(doc(db, "tasks", id), updated);
  return { _id: id, ...snap.data(), ...updated };
};

export const deleteTask = async (id) => {
  await deleteDoc(doc(db, "tasks", id));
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
