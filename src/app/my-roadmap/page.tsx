"use client";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "@/components/shadcn/use-toast";
import { RoadmapData } from "@/interfaces/api-responses";
import Loader from "@/components/custom/loader";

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

  if (loading)
    return (
      <div className="flex justify-center items-center h-[650px] w-full">
        <Loader />
      </div>
    );

  if (!roadmap) return null;

  return (
    <div className="px-5 py-5">
      <h1 className="text-2xl">My Roadmaps</h1>
      <Table className=" my-4">
        {/* <TableCaption className="py-5 px-5">A list of your recent invoices.</TableCaption> */}
        <TableHeader className="from-neutral-700 ">
          <TableRow>
            <TableHead>Career </TableHead>
            <TableHead>Start</TableHead>
            <TableHead>Time Taken⌛</TableHead>
            <TableHead className="text-right">Stars⭐</TableHead>
            <TableHead className="text-right ">Name🧑‍💻</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {roadmap.map((e) => {
            // let start = e.blocks[0].name
            return (
              <TableRow
                key={e.id}
                onClick={() => router.push(`/my-roadmap/${e.slug}`)}
                className="cursor-pointer "
              >
                <TableCell className="font-medium">{e.name}</TableCell>
                <TableCell>{"start"}</TableCell>
                <TableCell>243 Day</TableCell>
                <TableCell className="text-right">3</TableCell>
                <TableCell className="text-right">{e.userName}</TableCell>
                <TableCell className="text-right">Remove</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

export default MyRoadmap;
