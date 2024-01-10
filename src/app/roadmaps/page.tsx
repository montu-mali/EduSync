"use client";

import { useToast } from "@/components/shadcn/use-toast";
import { RoadmapData } from "@/interfaces/api-responses";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

function Page() {
  const [roadmaps, setRoadmaps] = useState<RoadmapData[]>([]);
  const { toast } = useToast();

  const fetchRoadmaps = () => {
    axios
      .get("/api/roadmap")
      .then((res) => {
        setRoadmaps(res.data.data);
      })
      .catch(() => {
        setRoadmaps([]);
        toast({
          description: "Something went wrong while fetching data!",
          variant: "destructive",
        });
      });
  };

  useEffect(fetchRoadmaps, []);

  return (
    <div className="grid ">
      <h1 className=" text-3xl px-4 gap-4 py-5">Language</h1>
      <div className="grid grid-cols-4 px-4 gap-4"> 
        {roadmaps.map((e, i) => (
          <Box key={i} name={e.name} slug={e.slug} />
        ))}
      </div>
    </div>
  );
}

export default Page;

function Box(props: { name: string; slug: string }) {
  return (
    <Link
      href={`/roadmaps/${props.slug}`}
      className="p-5 py-5 border grid justify-center items-center rounded-sm border-r-2 "
    >
      <h2 className="text-xl"> {props.name}</h2>
      <h3 className="flex justify-center py-3"> 3 Roadmap</h3>
    </Link>
  );
}
