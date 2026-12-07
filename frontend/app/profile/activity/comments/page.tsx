// app/profile/page.tsx
import { createClient } from "@/app/utils/supabase/server";
import { redirect } from "next/navigation";
import { getUserCommentedPosts } from "@/app/api/supabase-api/comment-api";
import { Post } from "@/app/types/models";

import PostList from "@/app/components/PostList";
import Link from "next/link";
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

  return (
    <div>
      <div className="mt-6 space-y-6">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center gap-4">
            <p>
              You haven't commented on anything yet. Check out the latest{" "}
              <Link href={"/popular/posts"} className="link">
                posts here.
              </Link>
            </p>
          </div>
        ) : (
          <PostList posts={posts} />
        )}
      </div>
    </div>
  );
}
