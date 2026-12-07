// app/profile/page.tsx
import { createClient } from "@/app/utils/supabase/server";
import { redirect } from "next/navigation";
import { getPostsByUserIds } from "@/app/api/supabase-api/post-api";
import PostList from "@/app/components/PostList";
import { Post } from "@/app/types/models";
import Link from "next/link";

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
        {posts.length === 0 ? (
          <div className="flex flex-col items-center gap-4">
            <p>You haven't posted anything yet.</p>
            <p>
              Review one of the{" "}
              <Link
                href={"/games/rating/85/sort/rating_count_desc"}
                className="link "
              >
                popular games here.
              </Link>
            </p>
            <p>
              You can also{" "}
              <Link href={"/list/new"} className="link">
                create a list
              </Link>{" "}
              or{" "}
              <Link href={"/discussion/new"} className="link">
                start a discussion.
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
