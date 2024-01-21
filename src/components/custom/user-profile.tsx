import { SignedIn, UserButton, SignedOut, SignInButton } from "@clerk/nextjs";
import React from "react";
import { dark } from "@clerk/themes";
import { Button } from "../shadcn/button";
import Link from "next/link";

export default function UserProfile() {
  return (
    <>
      <SignedIn>
<<<<<<< HEAD
<<<<<<< HEAD
        <div className="flex  justify-between items-center w-full">
=======
        <div className="flex justify-between items-center w-full">
>>>>>>> main
=======
        <div className="flex  justify-between items-center w-full">
>>>>>>> main
          <Button variant={"outline"}>
            <Link href={"/my-roadmap"}>MyRoadmap</Link>
          </Button>
          <UserButton />
        </div>
      </SignedIn>
      <SignedOut>{/* <SignInButton > */}</SignedOut>
    </>
  );
}
