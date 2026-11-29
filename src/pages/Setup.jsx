import React, { useContext, useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import { createProfile, setActiveUser, getAllUsers } from "../utils/taskStore";
import { LuUser, LuUpload, LuTrash, LuCircleCheck } from "react-icons/lu";

const Setup = () => {
  const [name, setName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState("");
  const [hasUsers, setHasUsers] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef(null);
  const { switchUser } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    getAllUsers().then((u) => setHasUsers(u.length > 0));
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setPreviewUrl(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleAvatarKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    setError("");
    setSubmitting(true);

    let profileImageUrl = "";
    if (imageFile) {
      profileImageUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(imageFile);
      });
    }

    const newUser = await createProfile({ name: name.trim(), profileImageUrl });
    setActiveUser(newUser._id);
    await switchUser(newUser._id);
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex flex-col justify-center w-full md:w-[55vw] px-8 sm:px-20 py-14 bg-white dark:bg-[#0f1117] transition-colors">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <LuCircleCheck className="text-white text-lg" />
          </div>
          <span className="text-[15px] font-semibold text-gray-800 dark:text-slate-100 tracking-tight">
            TaskFlow
          </span>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
          Create a profile 👋
        </h3>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1.5 mb-8">
          Enter your name and an optional photo.
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <div className="flex justify-center mb-7">
            <input
              type="file"
              accept="image/*"
              ref={inputRef}
              onChange={handleImageChange}
              className="hidden"
            />
            {!previewUrl ? (
              <div
                role="button"
                tabIndex={0}
                aria-label="Upload profile photo"
                onClick={() => inputRef.current?.click()}
                onKeyDown={handleAvatarKeyDown}
                className="w-24 h-24 flex items-center justify-center bg-blue-50 dark:bg-[#1e3a5f] rounded-full relative cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <LuUser className="text-5xl text-primary dark:text-blue-300" />
                <button
                  type="button"
                  aria-label="Choose image"
                  className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 shadow cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    inputRef.current?.click();
                  }}
                >
                  <LuUpload className="text-sm" />
                </button>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={previewUrl}
                  alt="profile"
                  className="w-24 h-24 rounded-full object-cover border-4 border-blue-100 dark:border-[#2d3148]"
                />
                <button
                  type="button"
                  aria-label="Remove profile photo"
                  className="w-8 h-8 flex items-center justify-center bg-rose-500 text-white rounded-full absolute -bottom-1 -right-1 shadow cursor-pointer"
                  onClick={handleRemoveImage}
                >
                  <LuTrash className="text-sm" />
                </button>
              </div>
            )}
          </div>

          <div className="mb-2">
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300 block mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Rawan"
              value={name}
              onChange={({ target }) => setName(target.value)}
            />
          </div>

          {error && (
            <p className="text-rose-500 dark:text-rose-400 text-xs mt-1 mb-2">
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary mt-5" disabled={submitting}>
            {submitting ? "Creating..." : "GET STARTED"}
          </button>

          {hasUsers && (
            <button
              type="button"
              className="w-full text-sm text-gray-500 dark:text-slate-400 hover:text-primary dark:hover:text-blue-400 mt-3 py-2 transition-colors cursor-pointer"
              onClick={() => navigate("/select-user")}
            >
              ← Back to profiles
            </button>
          )}
        </form>
      </div>

      <div className="hidden md:flex flex-col justify-center items-center w-[45vw] min-h-screen bg-gradient-to-br from-[#1368EC] to-[#6B21A8] dark:from-[#0f2c6b] dark:to-[#3b1261] relative overflow-hidden transition-colors">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute bottom-10 -left-16 w-56 h-56 rounded-full bg-white/5" />
        <div className="relative z-10 text-center text-white px-10">
          <h1 className="text-3xl font-bold leading-snug mb-4">
            Your personal<br />task manager.
          </h1>
          <p className="text-white/70 text-sm leading-relaxed max-w-xs mx-auto">
            Each profile has its own tasks — saved to the cloud.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Setup;