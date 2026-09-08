import { notFound, redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getPostById, updatePost } from "@/lib/actions/post.actions";
import PostForm from "@/components/PostForm";

export default async function EditPostPage({ params }) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  const { userId } = await auth();

  if (userId !== post.authorId) {
    redirect(`/post/${id}`);
  }

  const updateAction = async (formData) => {
    "use server";
    await updatePost(id, formData);
  };

  return (
    <>
      <section className="bg-primary px-5 py-10">
        <div className="inline-block bg-black px-6 py-4">
          <h1 className="text-white font-extrabold text-2xl md:text-3xl uppercase">
            Edit Post
          </h1>
        </div>
      </section>

      <section>
        <PostForm action={updateAction} initialData={post} submitLabel="Save changes" />
      </section>
    </>
  );
}
