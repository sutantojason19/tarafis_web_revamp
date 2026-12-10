"use client";

import { useMemo, useState } from "react";

export default function ProductSearchPanel({onSearch}) {
  const categories = useMemo(
    () => [
      { value: "", label: "All Product Types" },
      { value: "consumables", label: "Medical Consumable" },
      { value: "equipment", label: "Medical Equipment" },
      { value: "license_holding", label: "License Holding" },
    ],
    []
  );

  const brands = useMemo(
    () => [
      { value: "", label: "Select Brand" },
      { value: "Dasol", label: "Dasol" },
      { value: "Anscare", label: "Anscare" },
      { value: "Surgical Shoes", label: "Surgical Shoes" },
      { value: "Mindray", label: "Mindray" },
      { value: "Samsung", label: "Samsung" },
      { value: "Medtronic Diabetes", label: "Medtronic Diabetes" },
    ],
    []
  );

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // REMOVED:
    // console.log({
    //   query: query.trim(),
    //   category,
    //   brand,
    // });

    // ADDED: Send filters to the parent component
    onSearch({
      query: query.trim(),
      category,
      brand,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-4 md:px-5 md:py-5 shadow-sm"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[2.2fr_1fr_1fr_170px] md:items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search product..."
          className="h-[54px] w-full rounded-xl bg-gray-50 px-5 text-sm text-gray-900 border border-transparent placeholder:text-gray-500 outline-none hover:border-gray-200 focus:bg-white focus:border-[#2867AD] focus:ring-4 focus:ring-[#2867AD]/15 transition"
        />

        <SelectField value={category} onChange={setCategory} options={categories} />

        <SelectField value={brand} onChange={setBrand} options={brands} />

        <button
          type="submit"
          className="h-[54px] w-full rounded-xl bg-[#2867AD] text-white text-sm font-semibold shadow-sm hover:brightness-110 active:brightness-95 focus:outline-none focus:ring-4 focus:ring-[#2867AD]/25 transition"
        >
          Search
        </button>
      </div>
    </form>
  );
}

function SelectField({ value, onChange, options }) {
  return (
    <div className="relative w-full">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-[54px] w-full rounded-xl bg-gray-50 px-5 pr-11 text-sm text-gray-900 border border-transparent outline-none appearance-none hover:border-gray-200 focus:bg-white focus:border-[#2867AD] focus:ring-4 focus:ring-[#2867AD]/15 transition"
      >
        {options.map((opt) => (
          <option key={opt.value || opt.label} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
}
