"use client";

import { useCategory } from "@/app/provider/CategoryProvider";
import { useRouter } from "next/navigation";

export const CategoryNameList = () => {
  const { category, loading } = useCategory();
  const router = useRouter();

  if (loading) return <p className="text-white">Loading...</p>;

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-wrap gap-3 overflow-x-auto md:overflow-visible">
        {category.map((c) => (
          <button
            key={c._id}
            className="py-2 px-4 text-sm rounded-[20px] border border-gray-300 flex gap-2 bg-white hover:bg-gray-100 transition"
            onClick={() => router.push(`category-type/${c._id}`)}
          >
            <span>{c.categoryName}</span>
            <span className="text-gray-500">{c.foodCount}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
