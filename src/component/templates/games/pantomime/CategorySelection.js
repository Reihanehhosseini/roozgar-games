"use client";

import categories from "@/data/pantomime/categories";
import CategoryCard from "./CategoryCard";

export default function CategorySelection({ onSelect, usedCategories = [], activeTeam }) {
  const handleSelect = (category, points) => {
    onSelect({
      category,
      points,
    });
  };

  return (
    <main className="relative flex flex-col items-center w-full min-h-screen px-5 py-8 bg-[url(/images/bglight.PNG)] bg-no-repeat bg-cover bg-center">
      <div className="absolute h-12 top-3 w-[50%] mb-6 text-center bg-primary2 border-3 border-white mt-10 rounded-4xl flex items-center justify-center">
        <h2 className="text-xl font-black text-white">Team {activeTeam}</h2>
      </div>
      <div className="w-full rounded-2xl py-12 px-3 flex flex-col items-center bg-white border-8 border-[#FFB21B] mt-10">
        <h1 className="mb-5 text-xl font-bold bg-primary2 text-white px-5 rounded-2xl py-2 border-2 border-[#FFE17B] bg-linear-to-b from-[#FFD34A] via-[#FFB21B] to-[#F68A08] shadow-[0_2px_0_#BD690C,0_15px_15px_rgba(90,50,0,0.2)]">
          Choose Your Category
        </h1>
        <div className="w-full max-w-md space-y-3 mt-10 font-persian!">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onSelect={handleSelect}
              usedCategories={usedCategories[category.id] || []}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
