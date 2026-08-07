import Image from "next/image";

export default function Home() {
  return (
    <>
      <section className="bg-primary px-5 py-10 text-black md:py-16 text-center">
        <div className="mx-w-3xl px-6 py-4 inline-block bg-white dark:bg-black">
          <h1>WELCOME TO DALSE BLOG</h1>
        </div>
        <p className="text-sm mt-4 max-w-xl mx auto dark:text-black">
          Read Post From Community
        </p>
        <form>
          <div>
            <input />
            <button>button</button>
          </div>
        </form>
      </section>
    </>
  );
}
