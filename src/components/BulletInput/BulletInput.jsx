
"use client";

export default function BulletInput({
  label,
  value = [],
  onChange,
}) {
  function handleBulletChange(index, newValue) {
    const updated = [...value];
    updated[index] = newValue;
    onChange(updated);
  }

  function handleAddBullet() {
    onChange([...value, ""]);
  }

  function handleRemoveBullet(index) {
    onChange(value.filter((_, i) => i !== index));
  }

  const isSpecs = label === "Technical Specifications";

  return (
    <div className="w-full space-y-3">
      {/* Section header */}
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {label}
        </h3>

        <button
          type="button"
          onClick={handleAddBullet}
          className="
            inline-flex shrink-0 items-center gap-1
            rounded-md border border-gray-300
            px-3 py-1.5 text-sm font-medium
            text-gray-700 transition-colors
            hover:border-blue-400 hover:bg-blue-50
            hover:text-blue-600
          "
        >
          <span>+</span>
          {isSpecs ? "Add spec" : "Add feature"}
        </button>
      </div>

      {/* Bullet inputs */}
      {value.length > 0 ? (
        <div className="space-y-2">
          {value.map((bullet, index) => (
            <div
              key={index}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={bullet}
                onChange={(e) =>
                  handleBulletChange(index, e.target.value)
                }
                placeholder={
                  isSpecs
                    ? "Example: Display: 12.1 inches"
                    : "Enter a key feature"
                }
                className="
                  w-full rounded-md border
                  border-gray-300 px-3 py-2
                  text-sm outline-none
                  focus:border-blue-500
                  focus:ring-2 focus:ring-blue-100
                "
              />

              <button
                type="button"
                onClick={() => handleRemoveBullet(index)}
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-md text-gray-400
                  hover:bg-red-50 hover:text-red-500
                "
                aria-label={`Remove item ${index + 1}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-gray-200 bg-gray-50 px-4 py-3">
          <p className="text-sm text-gray-400">
            {isSpecs
              ? "No specifications added yet."
              : "No features added yet."}
          </p>
        </div>
      )}
    </div>
  );
}
