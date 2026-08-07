import Link from "next/link";
import React from "react";
import { ModeToggle } from "./ModeToggle";

const Navbar = () => {
  return (
    <>
      {" "}
      <header className="bg-yellow-500 p-6 shadow-sm px-5 py-3 dark:text-black">
        <nav className="flex items-center max-w-7xl mx-auto justify-between">
          <Link href="/">
            <span className="font-bold text-xl" text->
              Dalse <span className=" text-blue-600">Blog</span>
            </span>
          </Link>
          <div className="flex gap-5 text-sm">
            <Link
              href="/post/create"
              className="font-medium hover:text-blue-500"
            >
              Create
            </Link>
            <Link href="/profile">My Post</Link>
            <ModeToggle />
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
