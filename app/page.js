import { Search } from "lucide-react";
import Image from "next/image";

export default async function Home({ searchParams }) {
  const query = (await searchParams).query;
  return (
    <>
      <section className="bg-primary px-5 py-10 text-black md:py-16 text-center">
        <div className="mx-w-3xl px-6 py-4 inline-block bg-white dark:text-black">
          <h1>WELCOME TO DALSE BLOG</h1>
        </div>
        <p className="text-sm mt-4 max-w-xl mx-auto text-white dark:text-black">
          Read Post From Community
        </p>
        <form action="/" className="max-w-md mx-auto mt-6 ">
          <div className="bg-white flex items-center rounded-full overflow-hidden border border-white px-2">
            <input
              type="text"
              placeholder="search blog....."
              name="query"
              defaultValue={query}
              className="flex-1 px-4 py-3 text-sm focus:outline-none dark:text-blacks"
            />
            <button
              type="submit"
              className="bg-black text-white rounded-full w-9 h-9 flex items-center justify-center shrink-0"
            >
              <Search size={16} />
            </button>
          </div>
        </form>
        {/* <p className="text-red-800">This what i type {query}</p> */}
      </section>
    </>
  );
}
