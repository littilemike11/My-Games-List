import { TabItem, SortOption } from "@/app/components/ActivityTabs";

export const ACTIVITY_TABS: TabItem[] = [
  { name: "Posts", slug: "" },
  { name: "Comments", slug: "comments" },
  { name: "Likes", slug: "likes" },
];

export const ACTIVITY_SORT_OPTIONS: Record<string, SortOption[]> = {
  "": [
    { label: "Newest", value: "date", order: "desc" },
    { label: "Oldest", value: "date", order: "asc" },
  ],
  posts: [
    { label: "Newest", value: "date", order: "desc" },
    { label: "Oldest", value: "date", order: "asc" },
    { label: "Most Liked", value: "likes", order: "desc" },
  ],
  comments: [
    { label: "Newest", value: "date", order: "desc" },
    { label: "Oldest", value: "date", order: "asc" },
  ],
  likes: [
    { label: "Newest", value: "date", order: "desc" },
    { label: "Oldest", value: "date", order: "asc" },
  ],
};
