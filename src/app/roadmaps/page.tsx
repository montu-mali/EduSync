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
  // console.log(roadmaps);

  return (
    <div className="grid ">
      <h1 className=" text-3xl px-4 gap-4 py-5">Language</h1>
      <div className="grid grid-cols-4 px-4 gap-3">
        {roadmaps.map((e, i) => (
          <Box key={i} name={e.name} category={e.category} />
        ))}
      </div>
    </div>
  );
}

export default Page;

function Box(props: { name: string; category?: string }) {
  return (
    <Link
      href={`/roadmaps/${props.category}`}
      className="p-3 py-3 rounded-xl border grid border-r-3 "
    >
      <h2 className="text-xl flex align-center justify-center">
        {" "}
        {props.category}
      </h2>
      <h3 className="flex align-center justify-center py-3 text-sm">
        {" "}
        3 Roadmap 🧭
      </h3>
    </Link>
  );
}
