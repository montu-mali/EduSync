"use client";

import Loader from "@/components/custom/loader";
import { useToast } from "@/components/shadcn/use-toast";
import { RoadmapData } from "@/interfaces/api-responses";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

function Page() {
  const [roadmaps, setRoadmaps] = useState<
    { category: string; count: number }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchRoadmaps = () => {
    setLoading(true);
    axios
      .get("/api/roadmap/categories")
      .then((res) => {
        setRoadmaps(res.data.data);
      })
      .catch(() => {
        setRoadmaps([]);
        toast({
          description: "Something went wrong while fetching data!",
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  };

  useEffect(fetchRoadmaps, []);

  // if (loading)
  //   return (
  //     <div className="flex justify-center items-center h-[650px] w-full">
  //       <Loader />
  //     </div>
  //   );

  return (
    <div className="min-h-[90vh] flex">
      {loading ? (
        <div className="flex justify-center items-center h-[650px] w-full">
          <Loader />
        </div>
      ) : (
        <div className="w-full h-full">
          {" "}
          <div className="px-10  md:px-20 grid xl:px-40   ">
            <h1 className=" text-2xl text-center px-4 gap-4 py-5">Language</h1>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4  flex-wrap">
              {roadmaps?.map((e, i) => (
                <Box
                  key={i}
                  name={e.category}
                  category={e.category!}
                  count={e.count}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Page;

function Box(props: { name: string; category: string; count: number }) {
  return (
    <Link
      href={`/roadmaps/${props.category}`}
      className="p-2  border grid justify-center text-center items-center rounded-md hover:bg-muted"
    >
      <h2 className="text-xl capitalize"> {props.name}</h2>
      <h3 className="flex text-sm justify-center py-2">
        {" "}
        {props.count || 0} Roadmap
      </h3>
    </Link>
  );
}
