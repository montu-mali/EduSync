"use client";

import { useToast } from "@/components/shadcn/use-toast";
import axios from "axios";
import { CircleDot } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import parser from "html-react-parser";
import { RoadmapData } from "@/interfaces/api-responses";
import Loader from "@/components/custom/loader";

const OneMap = () => {
  const qs = useParams();

  const [roadmap, setRoadmap] = useState<RoadmapData>();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);

  const fetchRoadmaps = () => {
    let slug = qs.slug || "javascriptnkuceeycp2bmximpdn27ib";
    setLoading(true);
    axios
      .get(`/api/roadmap?slug=${slug}`)
      .then((res) => {
        setRoadmap(res.data.data);
      })
      .catch(() => {
        toast({
          description: "Something went wrong while fetching data!",
          variant: "destructive",
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };
  useEffect(fetchRoadmaps, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-[650px] w-full">
        <Loader />
      </div>
    );

  if (!roadmap) return null;

  return (
    <>
      <div className="py-10 px-5 max-w-[800px]  m-auto text-center text-4xl">
        <div className="mb-16">
          <h1 className="">{roadmap.name}</h1>
          <p className="text-xl italic text-right mt-5 mr-3">
            -By {roadmap.userName}
          </p>
        </div>
        {roadmap.blocks.map((e) => {
          return (
            <div key={e.id} className="border-l-8   h-fit  relative">
              <CircleDot
                className="absolute left-[-20px] top-[-17px] text-muted "
                size={32}
                strokeWidth={4}
              />
              <div className="  flex flex-col  justify-start py-4 px-1 gap-10 ">
                <div className=" border rounded-2xl p-5">
                  <div className="flex justify-between mb-10">
                    <h3 className="text-left text-2xl">{e.name}</h3>

                    <span className="text-left text-sm border p-2 rounded-md">
                      {" "}
                      Estimate Time : 4 week
                    </span>
                  </div>
                  <div className="roadmap-content ">{parser(e.content)}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default OneMap;
