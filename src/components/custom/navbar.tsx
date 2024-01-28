"use client";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/shadcn/sheet";
import { AlignJustify } from "lucide-react";
import { ThemeProvider } from "next-themes";
import React from "react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "../shadcn/button";
import { SignInButton, SignUpButton, useAuth } from "@clerk/nextjs";
import UserProfile from "@/components/custom/user-profile";
import Link from "next/link";

function Navbar() {
  const { isSignedIn } = useAuth();

  return (
    <nav className="flex  justify-between items-center px-4 py-4 relative">
      <Link href={"/"} className="logo w-1/3 text-2xl">
        <img src="/logo.svg" alt="logo" width={160} />
      </Link>
      <ul className="hidden  md:flex  gap-5 absolute left-1/2 -translate-x-1/2">
        <li className="cursor-pointer">
          <Link className="hover:text-blue-500" href="/">
            Home
          </Link>
        </li>
        <li className="cursor-pointer">
          <Link className="hover:text-blue-500" href="/roadmaps">
            Roadmap
          </Link>
        </li>
        <li className="cursor-pointer">
          <Link className="hover:text-blue-500" href="/roadmap/create">
            Create
          </Link>
        </li>
        <li className="cursor-pointer">
          <Link className="hover:text-blue-500" href="/guideBot">
            S-Bot
          </Link>
        </li>
        <li className="hidden md:block cursor-pointer ">
          <Sheet>
            <SheetTrigger>
              {" "}
              <AlignJustify />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <Link href={"/"} className="logo w-1/3 text-2xl">
                  <img src="/logo.svg" alt="logo" width={160} />
                </Link>
                {/* <SheetDescription>
                  This action cannot be undone. This will permanently delete
                  your account and remove your data from our servers.
                </SheetDescription> */}
                <ul className="grid pt-8  w-1/3 min-w-full text-center">
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/">
                      Home
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/roadmaps">
                      Roadmap
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link
                      className="hover:text-blue-500"
                      href="/roadmaps/create"
                    >
                      Create
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/guideBot">
                      S-Bot
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/forum">
                      Forum
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link
                      className="hover:text-blue-500"
                      href="/job-recommender"
                    >
                      Job-Recommender
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/feedback">
                      FeedBack
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/about">
                      About
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/contact">
                      Contact
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/courses">
                      Top Courses
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/topJobs">
                      Top-Jobs
                    </Link>
                  </li>
                </ul>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </li>
      </ul>
      <div className="hidden  md:flex items-center gap-3">
        {isSignedIn ? (
          <UserProfile />
        ) : (
          <>
            <Button variant={"secondary"}>
              <SignInButton />
            </Button>
            <Button variant={"default"}>
              <SignUpButton />
            </Button>
          </>
        )}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeToggle />
        </ThemeProvider>
      </div>
      {/* ////////////////////////////////////////////////////////// md : responsive */}
      <div className="block md:hidden w-1/3">
        {" "}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeToggle />
        </ThemeProvider>
      </div>
      <div className="block   md:hidden ">
        <Sheet>
          <SheetTrigger className="md:hidden">
            <AlignJustify />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <Link href={"/"} className="logo w-1/3 text-2xl">
                <img src="/logo.svg" alt="logo" width={160} />
              </Link>

              <SheetDescription className="w-full flex flex-col gap-5 py-5  text-center justify-center">
                <div className="flex items-center  gap-3  md:flex  ">
                  {isSignedIn ? (
                    <UserProfile />
                  ) : (
                    <div className="flex justify-start gap-2 w-full">
                      <Button variant={"secondary"}>
                        <SignInButton />
                      </Button>
                      <Button variant={"default"}>
                        <SignUpButton />
                      </Button>
                    </div>
                  )}
                </div>
                <ul className="grid  w-1/3 min-w-full text-center">
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/">
                      Home
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/roadmaps">
                      Roadmap
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link
                      className="hover:text-blue-500"
                      href="/roadmaps/create"
                    >
                      Create
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/guideBot">
                      S-Bot
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link
                      className="hover:text-blue-500"
                      href="/job-recommender"
                    >
                      Job-Recommender
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/about">
                      About
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/about">
                      FeedBack
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/about">
                      Contact
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/courses">
                      Top Courses
                    </Link>
                  </li>
                  <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                    <Link className="hover:text-blue-500" href="/topJobs">
                      Top-Jobs
                    </Link>
                  </li>
                </ul>
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}

export default Navbar;
