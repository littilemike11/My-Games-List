"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type TabItem = {
  name: string;
  slug: string;
};

type TabsProps = {
  basePath: string;
  tabs: TabItem[];
};

export default function ActivityTabs({ basePath, tabs }: TabsProps) {
  const pathname = usePathname();

  // Determine active tab from the current URL
  const activeTab = tabs.find((tab) => {
    const tabPath = tab.slug ? `${basePath}/${tab.slug}` : basePath;

    return pathname === tabPath;
  });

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
    </div>
  );
}
