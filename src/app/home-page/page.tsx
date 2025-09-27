/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";
import { CategoryNameList } from "@/components/CategoryNameList";
import { FoodCategoryList } from "@/components/FoodCategoryList";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <>
      <div className="w-screen min-h-screen bg-[#404040]">
        <Header />

        {/* Background Image */}
        <img
          src="./BackMain.png"
          className="w-full h-[250px] md:h-[668px] object-cover"
        />

        {/* Categories Section */}
        <div className="bg-[#404040] rounded-[8px] p-4 md:p-6">
          <div className="text-lg md:text-[20px] font-semibold text-white mb-2">
            Categories
          </div>

          {/* Make categories scrollable on small screens */}
          <div className="flex overflow-x-auto gap-3 pb-2 md:pb-0">
            <CategoryNameList />
          </div>

          <FoodCategoryList />
        </div>
      </div>
    </>
  );
}
