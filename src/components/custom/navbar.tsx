"use client";

import { ThemeProvider } from "next-themes";
import React from "react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "../shadcn/button";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-4 py-4">
      <div className="logo text-2xl">logo</div>
      <div className="flex items-center gap-3">
        <Button variant={"outline"}>Login</Button>
        <Button variant={"default"}>Sign up</Button>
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
