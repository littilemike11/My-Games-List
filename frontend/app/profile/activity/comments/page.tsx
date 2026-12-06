// app/profile/page.tsx
import { createClient } from "@/app/utils/supabase/server";
import { redirect } from "next/navigation";
import { getUserCommentedPosts } from "@/app/api/supabase-api/comment-api";
import { Post } from "@/app/types/models";

import PostList from "@/app/components/PostList";
export default async function UserCommentsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/auth/sign-up");
  }

  const userID = user.id;
  const posts: Post[] = await getUserCommentedPosts(userID);

  console.log(posts);
  return (
    <div>
      <div className="mt-6 space-y-6">
        <PostList posts={posts} />
      </div>
    </div>
  );
}
