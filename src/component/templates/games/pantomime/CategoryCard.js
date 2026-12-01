"use client";

export default function CategoryCard({ category, onSelect, usedCategories = [] }) {
  const isGolden = category.id === "golden";

  return (
    <div className="flex items-center justify-between gap-3 rounded-full bg-gray-100 px-5 py-2 flex-row-reverse">
      <h3 className="text-sm font-bold text-button font-persianFont">{category.title}</h3>

      <div className="flex items-center gap-2">
        {category.points.map((point) => (
          <button
            key={point}
            onClick={() => onSelect(category, point)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white font-bold text-white shadow-md transition-transform active:scale-90 ${
              isGolden
                ? "bg-amber-400"
                : "bg-primary2 disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed"
            }`}
            disabled={usedCategories.includes(point)}
          >
            {point}
          </button>
        ))}
      </div>
    </div>
  );
}
