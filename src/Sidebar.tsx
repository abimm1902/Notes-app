
import {
  selectCategoryCounts,
  setSelectedCategory,
  selectSelectedCategory,
} from "./features/notes/filtersSlice";

import { useAppDispatch, useAppSelector } from "./store/hooks";
import type { NoteCategory } from "./types/note";

// "All" is an additional filter option
type CategoryFilter = "All" | NoteCategory;

function Sidebar() {
  const dispatch = useAppDispatch();

  const selectedCategory = useAppSelector(selectSelectedCategory);
  const categoryCounts = useAppSelector(selectCategoryCounts);

  const categories: CategoryFilter[] = [
    "All",
    "Work",
    "Personal",
    "Ideas",
    "Others",
  ];

  return (
    <div className="w-full min-h-auto shrink-0 bg-[#03010a] px-6 py-5 md:w-[240px] md:min-w-[240px] md:min-h-[calc(100vh-60px)] md:p-[25px]">

      <h3 className="mb-3 text-[#a9a5a5] md:mb-5">
        Categories
      </h3>

      <ul className="flex flex-wrap gap-2 p-0 md:block md:list-none">
        {categories.map((category) => {
          const count = categoryCounts[category] || 0;

          return (
            <li
              key={category}
              className={`mb-0 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#eee] bg-white px-3 py-3 text-[#a9a5a5] md:mb-2 md:justify-between md:border-0 md:bg-transparent ${
                selectedCategory === category
                  ? "bg-[#e9e3ff] font-bold text-[#090418] md:bg-[#e9e3ff]"
                  : ""
              }`}
              onClick={() => dispatch(setSelectedCategory(category))}
            >
              {category}
              <span>{count}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Sidebar;
