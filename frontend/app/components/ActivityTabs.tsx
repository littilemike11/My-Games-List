"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export type TabItem = {
  name: string;
  slug: string;
};

export type SortOption = {
  label: string;
  value: string;
  order: "asc" | "desc";
};

type TabsProps = {
  basePath: string;
  tabs: TabItem[];
  sortOptions?: Record<string, SortOption[]>;
  showSort?: boolean;
};

export default function ActivityTabs({
  basePath,
  tabs,
  sortOptions,
  showSort = false,
}: TabsProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Determine active tab from the current URL
  const activeTab = tabs.find((tab) => {
    const tabPath = tab.slug ? `${basePath}/${tab.slug}` : basePath;

    return pathname === tabPath;
  });

  const currentSortOptions =
    activeTab && sortOptions ? sortOptions[activeTab.slug] : undefined;

  const currentSort = searchParams.get("sort");
  const currentOrder = searchParams.get("order");

  return (
    <div className="w-full border-b-2 flex justify-center mt-4 mb-6 gap-2">
      <div className="overflow-x-auto max-w-full">
        <div role="tablist" className="tabs tabs-border min-w-max">
          {tabs.map((tab) => {
            const href = tab.slug ? `${basePath}/${tab.slug}` : basePath;

            const isActive = activeTab?.slug === tab.slug;

            return (
              <Link
                key={tab.slug}
                href={href}
                role="tab"
                aria-selected={isActive}
                className={`tab px-4 lg:text-lg transition-colors ${
                  isActive
                    ? "tab-active text-primary hover:text-primary border-primary"
                    : "hover:!text-primary/80 !text-neutral-content/80"
                }`}
              >
                {tab.name}
              </Link>
            );
          })}
        </div>
      </div>

      {showSort && currentSortOptions && (
        <details className="dropdown dropdown-end">
          <summary className="btn btn-sm m-1">
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
              className="size-4"
              fill="currentColor"
            >
              <path d="M0 416c0 17.7 14.3 32 32 32h54.7c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48H480c17.7 0 32-14.3 32-32s-14.3-32-32-32H233.3c-12.3-28.3-40.5-48-73.3-48s-61 19.7-73.3 48H32c-17.7 0-32 14.3-32 32zm128 0a32 32 0 1 1 64 0 32 32 0 1 1-64 0z" />
            </svg>
            Sort
          </summary>

          <ul className="menu dropdown-content bg-base-200 rounded-box z-10 w-52 p-2 shadow-sm">
            {currentSortOptions.map((option) => (
              <li key={`${option.value}-${option.order}`}>
                <Link
                  href={`${basePath}${activeTab?.slug ? `/${activeTab.slug}` : ""}?sort=${option.value}&order=${option.order}`}
                  className={
                    currentSort === option.value &&
                    currentOrder === option.order
                      ? "active"
                      : ""
                  }
                >
                  {option.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
