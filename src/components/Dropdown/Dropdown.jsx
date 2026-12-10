"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * Dropdown
 * - items: string[] OR { label: string, value: string }[]
 * - value: selected value (string)
 * - onChange: (newValue: string) => void
 */
export default function Dropdown({
  label,
  items = [],
  value,
  onChange,
  placeholder = "Select...",
  disabled = false,
  className = "",
}) {
  const id = useId();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  // Normalize items to {label,value}
  const options = items.map((it) =>
    typeof it === "string" ? { label: it, value: it } : it
  );

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target)) setOpen(false);
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const pick = (val) => {
    onChange?.(val);
    setOpen(false);
  };

  return (
    <div ref={ref} className={`w-full ${className}`}>
      {label ? (
        <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-800">
          {label}
        </label>
      ) : null}

      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        className={[
          "flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-left",
          "focus:outline-none focus:ring-2 focus:ring-blue-500",
          disabled ? "cursor-not-allowed opacity-60" : "hover:bg-gray-50",
        ].join(" ")}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={selected ? "text-gray-900" : "text-gray-400"}>
          {selected ? selected.label : placeholder}
        </span>

        <svg
          className={`h-4 w-4 text-gray-500 transition ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open && !disabled && (
        <ul
          role="listbox"
          className="mt-2 max-h-60 w-full overflow-auto rounded-lg border bg-white py-1 shadow-lg"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => pick(opt.value)}
                  className={[
                    "w-full px-3 py-2 text-left text-sm",
                    active ? "bg-blue-50 text-blue-700" : "text-gray-800 hover:bg-gray-50",
                  ].join(" ")}
                >
                  {opt.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
