import { SignedIn, UserButton, SignedOut, SignInButton } from "@clerk/nextjs";
import React from "react";
import { dark } from "@clerk/themes";
import { Button } from "../shadcn/button";
import Link from "next/link";

export default function UserProfile() {
  return (
    <>
      <SignedIn>
        <div className="flex  justify-between items-center w-full">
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
