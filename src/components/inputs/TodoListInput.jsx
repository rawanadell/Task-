import React, { useState } from "react";
import { HiMiniPlus, HiOutlineTrash } from "react-icons/hi2";

const TodoListInput = ({ todoList, setTodoList }) => {
  const [option, setOption] = useState("");

  const handleAddOption = () => {
    if (option.trim()) {
      setTodoList([...todoList, { text: option.trim(), completed: false }]);
      setOption("");
    }
  };

  const handleDeleteOption = (index) => {
    const updatedArr = todoList.filter((_, idx) => idx !== index);
    setTodoList(updatedArr);
  };

  return (
    <div>
      {todoList.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-center bg-gray-50 dark:bg-[#252840] border border-gray-100 dark:border-[#2d3148] px-3 py-2 rounded-md mb-3 mt-2 transition-colors"
        >
          <p className="text-xs text-black dark:text-slate-200">
            <span className="text-xs text-gray-400 dark:text-slate-400 font-semibold mr-2">
              {index < 9 ? `0${index + 1}` : index + 1}
            </span>
            {item.text}
          </p>

          <button
            type="button"
            className="cursor-pointer"
            onClick={() => handleDeleteOption(index)}
          >
            <HiOutlineTrash className="text-lg text-rose-500 dark:text-rose-400" />
          </button>
        </div>
      ))}

      <div className="flex items-center gap-3 mt-3">
        <input
          type="text"
          placeholder="Enter Task"
          value={option}
          onChange={({ target }) => setOption(target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddOption())}
          className="w-full text-[13px] text-black dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400 outline-none bg-white dark:bg-[#252840] border border-slate-200 dark:border-[#2d3148] px-3 py-2 rounded-md transition-colors"
        />

        <button
          type="button"
          className="card-btn text-nowrap"
          onClick={handleAddOption}
        >
          <HiMiniPlus className="text-lg" /> Add
        </button>
      </div>
    </div>
  );
};

export default TodoListInput;