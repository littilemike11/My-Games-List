// app/profile/page.tsx
import { createClient } from "@/app/utils/supabase/server";
import { redirect } from "next/navigation";
import { getPostsByUserIds } from "@/app/api/supabase-api/post-api";
import PostList from "@/app/components/PostList";
import { Post } from "@/app/types/models";
export default async function ActivtyPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/auth/sign-up");
  }

  const userID = user.id;
  const posts: Post[] = await getPostsByUserIds([userID]);

  return (
    <div>
      <div className="mt-6 space-y-6">
        <PostList posts={posts} />
      </div>
    </div>
  );
}
