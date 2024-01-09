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

function Navbar() {
  const { isSignedIn } = useAuth();

  return (
    <nav className="flex justify-between items-center px-4 py-4">
      <div className="logo text-2xl">logo</div>

      <ul className="md:flex block gap-3 font-bold md:">
        <li className="cursor-pointer">Home</li>
        <li className="cursor-pointer">Roadmap</li>
        <li className="cursor-pointer">Create</li>
        <li className="cursor-pointer">About</li>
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
