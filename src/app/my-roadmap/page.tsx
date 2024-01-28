"use client";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "@/components/shadcn/use-toast";
import { RoadmapData } from "@/interfaces/api-responses";
import Loader from "@/components/custom/loader";
import { formatDistanceToNow } from "date-fns";

function MyRoadmap() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [roadmap, setRoadmap] = useState<RoadmapData[]>();

  const fetchRoadmaps = () => {
    setLoading(true);

    axios
      .get(`/api/my/roadmap`)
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

  return (
    <div className="min-h-[90vh] flex">
      {loading ? (
        <div className="flex justify-center items-center h-[650px] w-full">
          <Loader />
        </div>
      ) : (
        <div className="w-full h-full">
          <div className="px-5 md:px-10 lg:px-40 py-5">
            <h1 className="text-xl">My-Roadmaps</h1>
            <div className="hidden md:block">
              <Table className="  py-5 mt-6 border rounded-md p-4">
                {roadmap?.length === 0 && (
                  <TableCaption className="p-6">
                    You Have No Any Roadmap.
                  </TableCaption>
                )}
                <TableHeader className="from-neutral-700 hover:bg-none">
                  <TableRow className="">
                    <TableHead>Career </TableHead>
                    <TableHead>Start</TableHead>
                    <TableHead>Submit🕰️</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right ">Name🧑‍💻</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="py-10">
                  {roadmap?.map((roadmap) => (
                    <TableRow
                      key={roadmap?.id}
                      className="cursor-pointer py-10 "
                      onClick={() => router.push(`/my-roadmap/${roadmap.slug}`)}
                    >
                      <TableCell key={roadmap.id} className="font-medium">
                        {roadmap.name}
                      </TableCell>
                      <TableCell>{roadmap.category}</TableCell>
                      <TableCell>
                        {" "}
                        {formatDistanceToNow(roadmap.createdAt, {
                          addSuffix: true,
                        })}
                      </TableCell>
                      <TableCell>{roadmap.status}</TableCell>
                      <TableCell className="text-right">
                        {roadmap.userName}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className=" flex flex-col gap-2 w-full mt-5 rounded-md md:hidden">
              {roadmap?.length === 0 && (
                <div className="border cursor-pointer rounded-md p-2 justify-between flex flex-wrap gap-1 ">
                  You Have No Any Roadmap.
                </div>
              )}
              {roadmap?.map((roadmap) => (
                <div
                  key={roadmap.id}
                  onClick={() => router.push(`/my-roadmap/${roadmap.slug}`)}
                  className="border cursor-pointer rounded-md p-2 justify-between flex flex-wrap gap-1 "
                >
                  <span className="min-w-[40%] ">
                    <b>Career :</b>
                    <i>{roadmap.name}</i>
                  </span>
                  <span className="min-w-[40%] ">
                    <b>Start :</b>
                    <i>{roadmap.category}</i>
                  </span>
                  <span className="min-w-[40%] ">
                    <b>Submit🕰️ :</b>
                    <i>
                      {" "}
                      {formatDistanceToNow(roadmap.createdAt, {
                        addSuffix: true,
                      })}
                    </i>
                  </span>
                  <span className="min-w-[40%] ">
                    <b>Status :</b>
                    {roadmap.status}
                  </span>
                  <span className="min-w-[40%] ">
                    <b>Name🧑‍💻 :</b>
                    <i>{roadmap.userName}</i>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyRoadmap;
