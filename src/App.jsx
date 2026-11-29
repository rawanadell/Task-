import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from './pages/Admin/Dashboard';
import ManageTasks from './pages/Admin/ManageTasks';
import CreateTask from './pages/Admin/CreateTask';
import Setup from './pages/Setup';
import SelectUser from './pages/SelectUser';
import EditProfile from './pages/EditProfile';
import TaskDetails from './pages/TaskDetails';
import UserProvider, { UserContext } from './context/userContext';
import ThemeProvider from './context/themeContext';
import { Toaster } from 'react-hot-toast';
import { getActiveUserId } from './utils/taskStore';

// Shows loading spinner while user is being fetched
const AppRoutes = () => {
  const { user, loading } = useContext(UserContext);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-400 text-sm">Loading...</p>
    </div>
  );

  // Not logged in
  if (!user) {
    const hasId = getActiveUserId();
    return (
      <Routes>
        <Route path="/setup" element={<Setup />} />
        <Route path="/select-user" element={<SelectUser />} />
        <Route path="*" element={<Navigate to={hasId ? "/select-user" : "/setup"} replace />} />
      </Routes>
    );
  }

  // Logged in
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/tasks" element={<ManageTasks />} />
      <Route path="/create-task" element={<CreateTask />} />
      <Route path="/task-details" element={<TaskDetails />} />
      <Route path="/edit-profile" element={<EditProfile />} />
      <Route path="/select-user" element={<SelectUser />} />
      <Route path="/setup" element={<Setup />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

const App = () => {
  return (
    <ThemeProvider>
    <UserProvider>
      <Router>
        <AppRoutes />
      </Router>
      <Toaster toastOptions={{ className: "", style: { fontSize: "13px" } }} />
    </UserProvider>
    </ThemeProvider>
  );
};

export default App;
