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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/shadcn/sheet";
import UserProfile from "@/components/custom/user-profile";
import Link from "next/link";
import { AlignJustify } from "lucide-react";

function Navbar() {
  const { isSignedIn } = useAuth();

  return (
    <nav className="flex justify-between  items-center px-4 py-4 border-b ">
      <div className="logo text-2xl w-1/3">logo</div>
      <ul className="hidden gap-3 w-1/3 md:flex">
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
      <div className="w-1/3 md:hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeToggle />
        </ThemeProvider>
      </div>
      <div className="flex items-center hidden gap-3  md:flex ">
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
      <Sheet>
        <SheetTrigger className="md:hidden">
          <AlignJustify />
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            {/* <SheetTitle>EduSync</SheetTitle> */}

            <SheetDescription className="w-full flex flex-col gap-5 py-5  text-center justify-center">
              <div className="flex items-center  gap-3  md:flex  ">
                {isSignedIn ? (
                  <UserProfile />
                ) : (
                  <div className="flex justify-end gap-2 w-full">
                    <Button variant={"secondary"}>
                      <SignInButton />
                    </Button>
                    <Button variant={"default"}>
                      <SignUpButton />
                    </Button>
                  </div>
                )}
                {/* <ThemeProvider
                  attribute="class"
                  defaultTheme="light"
                  enableSystem
                  disableTransitionOnChange
                >
                  <ThemeToggle />
                </ThemeProvider> */}
              </div>
              <ul className="grid  w-1/3 min-w-full text-center">
                <li className="cursor-pointer p-3 border-b text-left min-w-full  ">
                  <Link href="/">Home</Link>
                </li>
                <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                  <Link href="/roadmaps">Roadmap</Link>
                </li>
                <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                  <Link href="/test">Create</Link>
                </li>
                <li className="cursor-pointer p-3 border-b text-left min-w-full ">
                  <Link href="/about">About</Link>
                </li>
              </ul>
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </nav>
  );
}

export default Navbar;
