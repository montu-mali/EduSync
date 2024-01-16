"use client";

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
    <nav className="flex justify-between items-center px-4 py-4 relative">
      <Link href={"/"} className="logo text-2xl">
        <img src="/logo.svg" alt="logo" width={160} />
      </Link>

      <ul className="md:flex block gap-5 absolute left-1/2 -translate-x-1/2">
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
          <Link className="hover:text-blue-500" href="/roadmaps/create">
            Create
          </Link>
        </li>
        <li className="cursor-pointer">
          <Link className="hover:text-blue-500" href="/about">
            About
          </Link>
        </li>
      </ul>
      <div className="flex items-center gap-3">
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
    </nav>
  );
}

export default Navbar;
