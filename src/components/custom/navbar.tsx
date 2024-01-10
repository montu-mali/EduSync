"use client";

import { ThemeProvider } from "next-themes";
import React from "react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "../shadcn/button";
import {
  SignIn,
  SignInButton,
  SignOutButton,
  SignUpButton,
  useAuth,
} from "@clerk/nextjs";
import UserProfile from "@/components/custom/user-profile";
import Link from "next/link";

function Navbar() {
  const { isSignedIn } = useAuth();

  return (
    <nav className="flex justify-between items-center px-4 py-4">
      <div className="logo text-2xl">logo</div>

      <ul className="md:flex block gap-3 font-bold md:">
        <li className="cursor-pointer">
          <Link href="/">Home</Link>
        </li>
        <li className="cursor-pointer">
          <Link href="/roadmaps">Roadmap</Link>
        </li>
        <li className="cursor-pointer">
          <Link href="/test">Create</Link>
        </li>
        <li className="cursor-pointer">
          <Link href="/about">About</Link>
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
