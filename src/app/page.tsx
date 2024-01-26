"use client";

import { Button } from "@/components/shadcn/button";
import Link from "next/link";
import { TextLoop } from "react-text-loop-next";

export default function AlertDialogDemo() {
  return (
    <section className="w-full h-[calc(100vh_-_72px)] relative grid items-center px-4  justify-center  md:flex justify-between">
      <div className="imgs relative w-[90%] flex justify-center md:w-[45%]">
        <img
          src="/collaborate.svg"
          className="select-none moveUpDown pointer-events-none w-full"
          alt="illustration"
        />
        <img
          src="/pattern.svg"
          className="absolute select-none pointer-events-none home-pattern top-0 w-full"
          alt="pattern"
        />
      </div>

      <div className="w-[45%] ">
        <h1 className="text-4xl grid font-semibold text-muted-foreground">
          <span className="mb-6 block">Find meaningful</span>
          <TextLoop
            className="text-7xl font-bold text-accent-foreground"
            children={["Roadmaps", "Guides", "Smart Bot", "job-recommender"]}
          />
          <div className="max-w-[100%] text-justify ">
            {" "}
            <TextLoop
              className="text-2xl w-200px text-wrap text-justify font-normal text-accent-foreground"
              children={[
                "Empower your journey with personalized roadmaps  tailored to your goals and aspirations.",
                "Experience the future of intelligent assistance with our AI-generated smart bot, your personalized companion for seamless and smart interactions",
                "Unlock your career potential with our job recommendation system, connecting your skills and interests to curated opportunities in your desired field.",
                "job-recommender",
              ]}
            />
          </div>
        </h1>
        <Link href={"/roadmaps"}>
          <Button className="mt-6">Explore</Button>
        </Link>
      </div>
    </section>
  );
}
