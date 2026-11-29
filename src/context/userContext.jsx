import React, { createContext, useState, useEffect } from "react";
import {
  getUser,
  saveUser,
  getAllUsers,
  setActiveUser,
  clearActiveUser,
} from "../utils/taskStore";

export const UserContext = createContext(null);

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const u = await getUser();
        if (active) setUser(u);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const updateUser = async (data) => {
    const updated = await saveUser(data);
    setUser(updated);
  };

  const switchUser = async (userId) => {
    setActiveUser(userId);
    const users = await getAllUsers();
    const found = users.find((u) => u._id === userId) || null;
    setUser(found);
  };

  const clearUser = () => {
    clearActiveUser();
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{ user, loading, updateUser, clearUser, switchUser }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;