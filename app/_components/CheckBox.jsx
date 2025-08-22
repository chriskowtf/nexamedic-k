import React from "react";
import { useFilter } from "../_context/FilterProvider";

export default function CheckBox({ label }) {
  const { filterSelectedValues, setFilterSelectedValues } = useFilter();

  if (!filterSelectedValues) return null;
  const isChecked = filterSelectedValues.includes(label);

  const handleChange = () => {
    if (isChecked) {
      // Remove from array
      setFilterSelectedValues((prev) => prev.filter((item) => item !== label));
    } else {
      // Add to array
      setFilterSelectedValues((prev) => [...prev, label]);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <input
        id={label}
        type="checkbox"
        checked={isChecked}
        onChange={handleChange}
        className="border-primary accent-primary checked:border-primary checked:bg-primary h-[0.9rem] w-[0.9rem] appearance-none rounded-xs border transition duration-150"
      />
      <label htmlFor={label} className="capitalize selection:bg-transparent">
        {label}
      </label>
    </div>
  );
}
