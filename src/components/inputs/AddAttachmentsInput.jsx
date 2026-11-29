import React, { useState } from "react";
import { HiOutlineTrash } from "react-icons/hi2";
import { LuPaperclip } from "react-icons/lu";

const AddAttachmentsInput = ({ attachments, setAttachments }) => {
  const safeAttachments = Array.isArray(attachments) ? attachments : [];
  const [link, setLink] = useState("");

  const handleAddLink = () => {
    if (link.trim()) {
      setAttachments([
        ...safeAttachments,
        { type: "link", name: link.trim(), url: link.trim() },
      ]);
      setLink("");
    }
  };

  const handleDelete = (index) => {
    setAttachments(safeAttachments.filter((_, i) => i !== index));
  };

  const getName = (item) => (typeof item === "string" ? item : item.name);
  const getUrl = (item) => (typeof item === "string" ? item : item.url);

  return (
    <div>
      {safeAttachments.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-center bg-gray-50 dark:bg-[#252840] border border-gray-100 dark:border-[#2d3148] px-3 py-2 rounded-md mb-2 mt-2 transition-colors"
        >
          <div className="flex-1 flex items-center gap-3 overflow-hidden">
            <LuPaperclip className="text-gray-400 dark:text-slate-400 shrink-0" />
            <a
              href={getUrl(item)}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-primary dark:text-blue-400 underline truncate"
            >
              {getName(item)}
            </a>
          </div>
          <button
            type="button"
            className="cursor-pointer ml-2 shrink-0"
            onClick={() => handleDelete(index)}
          >
            <HiOutlineTrash className="text-lg text-rose-500 dark:text-rose-400" />
          </button>
        </div>
      ))}

      <div className="flex items-center gap-3 mt-3">
        <div className="flex-1 flex items-center gap-2 border border-slate-200 dark:border-[#2d3148] rounded-md px-3 bg-white dark:bg-[#252840] transition-colors">
          <LuPaperclip className="text-gray-400 dark:text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Paste a file link..."
            value={link}
            onChange={({ target }) => setLink(target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddLink();
              }
            }}
            className="w-full text-[13px] text-black dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 outline-none py-2 bg-transparent"
          />
        </div>
        <button
          type="button"
          className="card-btn text-nowrap"
          onClick={handleAddLink}
        >
          + Add
        </button>
      </div>
    </div>
  );
};

export default AddAttachmentsInput;