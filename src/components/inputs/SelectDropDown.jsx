import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const SelectDropDown = ({ options, value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const selectedLabel = value
    ? options.find((opt) => opt.value === value)?.label
    : placeholder;

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full text-sm text-black dark:text-slate-100 outline-none bg-white dark:bg-[#252840] border border-slate-200 dark:border-[#2d3148] px-2.5 py-3 rounded-md mt-2 flex justify-between items-center transition-colors cursor-pointer"
      >
        <span className={!value ? "text-gray-400 dark:text-slate-400" : ""}>
          {selectedLabel}
        </span>
        <span className="ml-2 text-gray-500 dark:text-slate-400">
          <LuChevronDown
            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      {/* DropDown Menu */}
      {isOpen && (
        <div className="absolute w-full bg-white dark:bg-[#252840] border border-slate-100 dark:border-[#2d3148] rounded-md mt-1 shadow-md z-10 overflow-hidden">
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className={`px-3 py-2 text-sm cursor-pointer transition-colors ${
                value === option.value
                  ? "bg-blue-50 dark:bg-[#1e3a5f] text-primary dark:text-blue-300 font-medium"
                  : "text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-[#2c304d]"
              }`}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectDropDown;