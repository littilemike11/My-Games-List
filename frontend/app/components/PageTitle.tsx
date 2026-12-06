"use client";

import { usePathname } from "next/navigation";

export default function PageTitle() {
  const pathname = usePathname();

  const pageTitles: Record<string, string> = {
    "/profile/activity": "Activity",
    "/profile/activity/comments": "Comments",
    "/profile/activity/likes": "Likes",
    "/profile/activity/posts": "Posts",
  };

  const pageTitle = pageTitles[pathname] || "Profile";

  return (
    <h1 className="text-4xl text-pretty text-center font-bold">{pageTitle}</h1>
  );
}
