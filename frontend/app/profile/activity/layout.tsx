import ActivityTabs from "@/app/components/ActivityTabs";
import {
  ACTIVITY_TABS,
  ACTIVITY_SORT_OPTIONS,
} from "@/app/mockData/profileTabs";

export default function ActivityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="">
      <h1 className="text-4xl text-pretty text-center font-bold">Activity</h1>
      <ActivityTabs basePath="/profile/activity" tabs={ACTIVITY_TABS} />
      {children}
    </div>
  );
}
