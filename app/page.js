// import { Search } from "lucide-react";
// import Image from "next/image";
// const dummyPosts = [
//   {
//     _id: "6a43df6a6aa9f560c37c99c5",
//     title: "hhhhhhhhhhhhhhhh",
//     description: "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjj",
//     category: "tech",
//     image:
//       "https://img.magnific.com/free-vector/young-man-with-glasses-avatar_1308-175763.jpg",
//     content: "hhhhhhhhhhhhhhhhhhhhhhhhhhhhh",
//     authorId: "user_3FqzuTHIQjafSv02gbLcs3wKDHY",
//     authorName: "Akinola Ebitigha",
//     authorImage:
//       "https://img.magnific.com/free-vector/young-man-with-glasses-avatar_1308-175763.jpg",
//     createdAt: "2026-06-30T15:23:22.670+00:00",
//     updatedAt: "2026-06-30T15:23:22.670+00:00",
//     __v: 0,
//   },
//   {
//     _id: "6a43e59815c6c31609e8264b",
//     title: "the girst blog we test now",
//     description: "who am i",
//     category: "travel",
//     image:
//       "https://img.magnific.com/free-vector/young-man-with-glasses-avatar_1308-175763.jpg",
//     content: "i am editing the document now to test what is happening here ",
//     authorId: "user_3FqzuTHIQjafSv02gbLcs3wKDHY",
//     authorName: "Akinola Ebitigha",
//     authorImage:
//       "https://img.magnific.com/free-vector/young-man-with-glasses-avatar_1308-175763.jpg",
//     createdAt: "2026-06-30T15:49:45.009+00:00",
//     updatedAt: "2026-07-02T11:06:07.251+00:00",
//     __v: 0,
//   },
// ];
// export default async function Home({ searchParams }) {
//   const query = (await searchParams).query;
//   return (
//     <>
//       <section className="bg-primary px-5 py-10 text-black md:py-16 text-center">
//         <div className="mx-w-3xl px-6 py-4 inline-block bg-white dark:text-black">
//           <h1>WELCOME TO DALSE BLOG</h1>
//         </div>
//         <p className="text-sm mt-4 max-w-xl mx-auto text-white dark:text-black">
//           Read Post From Community
//         </p>
//         <form action="/" className="max-w-md mx-auto mt-6 ">
//           <div className="bg-white flex items-center rounded-full overflow-hidden border border-white px-2">
//             <input
//               type="text"
//               placeholder="search blog....."
//               name="query"
//               defaultValue={query}
//               className="flex-1 px-4 py-3 text-sm focus:outline-none dark:text-blacks"
//             />
//             <button
//               type="submit"
//               className="bg-black text-white rounded-full w-9 h-9 flex items-center justify-center shrink-0"
//             >
//               <Search size={16} />
//             </button>
//           </div>
//         </form>
//         {/* <p className="text-red-800">This what i type {query}</p> */}
//       </section>
//       <section>
//         <h2 className="font-bold text-xl mb-6">
//           {query ? ` Search results for "${query}"` : "All posts"}
//         </h2>

//         {dummyPosts.length === 0 ? (
//           <p className="text-gray-500 text-center py-10">No posts found yet.</p>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {dummyPosts.map((post) => (
//               // <PostCard key={post._id} post={post} />
//               <p>{post.authorName}</p>
//             ))}
//           </div>
//         )}
//       </section>
//     </>
//   );
// }
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/action/post.actions";
import { Search } from "lucide-react";
import Image from "next/image";
// Your dummy data
const posts = [
  {
    _id: "6a43df6a6aa9f560c37c99c5",
    title: "hhhhhhhhhhhhhhhh",
    description: "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjj",
    category: "tech",
    image:
      "https://img.magnific.com/free-vector/young-man-with-glasses-avatar_1308-175763.jpg",
    content: "hhhhhhhhhhhhhhhhhhhhhhhhhhhhh",
    authorId: "user_3FqzuTHIQjafSv02gbLcs3wKDHY",
    authorName: "Akinola Ebitigha",
    authorImage:
      "https://img.magnific.com/free-vector/young-man-with-glasses-avatar_1308-175763.jpg",
    createdAt: "2026-06-30T15:23:22.670+00:00",
    updatedAt: "2026-06-30T15:23:22.670+00:00",
    __v: 0,
  },
  {
    _id: "6a43e59815c6c31609e8264b",
    title: "Wonder Who The Goat Is?",
    description: "Messi Might Just Be The Goat",
    category: "Football",
    image:
      "https://i.pinimg.com/736x/6a/b6/4d/6ab64d86489beecf3532be8bf1c36b01.jpg",
    content: "i am editing the document now to test what is happening here ",
    authorId: "user_3FqzuTHIQjafSv02gbLcs3wKDHY",
    authorName: "Lionel Messi",
    authorImage:
      "https://i.pinimg.com/736x/7f/52/da/7f52dabce2350c8beeb215fbd4a11398.jpg",
    createdAt: "2026-06-30T15:49:45.009+00:00",
    updatedAt: "2026-07-02T11:06:07.251+00:00",
    __v: 0,
  },
];
export default async function Home({ searchParams }) {
  const query = (await searchParams).query;
  const posts = await getAllPosts(query);
  return (
    <>
      {JSON.stringify(posts, null, 2)}
      <section className="bg-primary px-5 py-10 md:py-16 text-center">
        <div className="max-w-3xl px-6 py-4 inline-block bg-white dark:bg-black">
          <h1>Welcome to Dalse Blog</h1>
        </div>
        <p className="text-white text-sm mt-4 max-w-xl mx-auto dark:text-black">
          Read post from community or share your own story
        </p>
        <form action="/" className="max-w-md mx-auto mt-6">
          <div className="bg-white flex items-center rounded-full overflow-hidden border-white px-2">
            <input
              type="text"
              placeholder="search..."
              name="query"
              defaultValue={query}
              className="flex-1 px-4 py-3 text-sm focus:outline-none  dark:text-black"
            ></input>
            <button
              type="submit"
              className="bg-black text-white rounded-full w-9 h-9 flex items-center justify-center"
            >
              <Search size={19} className="dark:text-white" />
            </button>
          </div>
        </form>
        <p className="text-red-500">The greatest of all time {query}</p>
      </section>
      <section className="px-5 py-8 max-w-7xl mx-auto">
        <h2 className="font-bold text-xl mb-6">
          {query ? `Search results for "${query}"` : "All posts"}
        </h2>

        {posts.length === 0 ? (
          <p className="text-gray-500 text-center py-10">No posts found yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
