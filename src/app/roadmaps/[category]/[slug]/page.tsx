"use client";

import { useToast } from "@/components/shadcn/use-toast";
import axios from "axios";
import { CircleDot } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import parser from "html-react-parser";
import { RoadmapData } from "@/interfaces/api-responses";
import Loader from "@/components/custom/loader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shadcn/accordion";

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
  console.log(roadmap);

  return (
    <div className="min-h-[90vh] flex">
      {loading ? (
        <div className="flex justify-center items-center h-[650px] w-full">
          <Loader />
        </div>
      ) : (
        <div className="w-full h-full">
          <div className="py-10 px-5 max-w-[800px]  m-auto text-center text-4xl">
            <div className="mb-16">
              <h1 className="">{roadmap?.name}</h1>
              <p className="text-xl italic text-right mt-5 mr-3">
                -By {roadmap?.userName}
              </p>
            </div>
            {roadmap?.blocks.map((e) => {
              return (
                (e.content || e.assignment) && (
                  <div key={e.id} className="border-l-8   h-fit  relative">
                    <CircleDot
                      className="absolute left-[-20px] top-[-17px] text-muted "
                      size={32}
                      strokeWidth={4}
                    />
                    <div className="  flex flex-col  justify-start py-4 px-1 gap-10 ">
                      <div className=" border rounded-2xl p-5">
                        <div className="flex justify-between mb-5">
                          <h3 className="text-left text-2xl">{e.name}</h3>
                          {e.aproxDays > 0 && (
                            <span className="text-left text-sm border p-2 rounded-md">
                              {" "}
                              Time : {e.aproxDays}
                            </span>
                          )}
                        </div>
                        <div className="roadmap-content p-0">
                          {e.content && (
                            <Accordion type="single" collapsible>
                              <AccordionItem value="item-1">
                                <AccordionTrigger>
                                  Content & Resource
                                </AccordionTrigger>
                                <AccordionContent>
                                  {parser(e.content)}
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          )}

                          {e.assignment && (
                            <Accordion type="single" collapsible>
                              <AccordionItem value="item-1">
                                <AccordionTrigger>Assignment</AccordionTrigger>
                                <AccordionContent>
                                  {parser(e.assignment)}
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default OneMap;
