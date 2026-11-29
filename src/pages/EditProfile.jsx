import React, { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import DashboardLayout from "../components/layouts/DashboardLayout";
import { LuUser, LuUpload, LuTrash } from "react-icons/lu";
import toast from "react-hot-toast";

const EditProfile = () => {
  const { user, updateUser } = useContext(UserContext);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [name, setName] = useState(user?.name || "");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(user?.profileImageUrl || null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setPreviewUrl(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) { setError("Please enter your name."); return; }
    setError("");
    setSaving(true);

    let profileImageUrl = user?.profileImageUrl || "";
    if (imageFile) {
      profileImageUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(imageFile);
      });
    } else if (!previewUrl) {
      profileImageUrl = "";
    }

    await updateUser({ name: name.trim(), profileImageUrl });
    toast.success("Profile updated!");
    setSaving(false);
    navigate("/dashboard");
  };

  return (
    <DashboardLayout activeMenu="Edit Profile">
      <div className="flex justify-center mt-10">
        <div className="form-card w-full max-w-md">
          <h2 className="text-xl font-medium mb-6">Edit Profile</h2>
          <form onSubmit={handleSubmit}>
            <div className="flex justify-center mb-7">
              <input type="file" accept="image/*" ref={inputRef} onChange={handleImageChange} className="hidden" />
              {!previewUrl ? (
                <div className="w-24 h-24 flex items-center justify-center bg-blue-50 rounded-full relative cursor-pointer">
                  <LuUser className="text-5xl text-primary" />
                  <button type="button"
                    className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 shadow"
                    onClick={() => inputRef.current.click()}>
                    <LuUpload className="text-sm" />
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <img src={previewUrl} alt="profile"
                    className="w-24 h-24 rounded-full object-cover border-4 border-blue-100" />
                  <button type="button"
                    className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full absolute -bottom-1 -right-1 shadow"
                    onClick={handleRemoveImage}>
                    <LuTrash className="text-sm" />
                  </button>
                </div>
              )}
            </div>

            <div className="mb-4">
              <label className="text-xs font-medium text-slate-600 block mb-1.5">Your Name</label>
              <input type="text" className="form-input" placeholder="e.g. Rawan"
                value={name} onChange={({ target }) => setName(target.value)} />
            </div>

            {error && <p className="text-red-500 text-xs mb-3">{error}</p>}

            <div className="flex gap-3 mt-6">
              <button type="button"
                className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50"
                onClick={() => navigate(-1)}>
                Cancel
              </button>
              <button type="submit" className="flex-1 btn-primary mt-0" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EditProfile;
