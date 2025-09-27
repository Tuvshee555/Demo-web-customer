"use client";

import { useCategory } from "@/app/provider/CategoryProvider";
import { FoodCard } from "./FoodCard";
import { useFood } from "@/app/provider/FoodDataProvider";

export const FoodCategoryList = () => {
  const { category } = useCategory();
  const { foodData } = useFood();

  return (
    <section className="w-full flex flex-col gap-6 mt-6">
      <div className="flex flex-col gap-8 bg-[#404040] rounded-md p-4 md:p-6">
        {category.map((cat) => {
          const filteredFood = foodData.filter(
            (dish) => dish.category === cat._id
          );

          return (
            <div key={cat._id} className="flex flex-col gap-3">
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                {cat.categoryName}{" "}
                <span className="text-gray-400">({filteredFood.length})</span>
              </h2>

              {filteredFood.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {filteredFood.map((dish) => (
                    <FoodCard key={dish._id} food={dish} />
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">
                  No food items available in this category.
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
