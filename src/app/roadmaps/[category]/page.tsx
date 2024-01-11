// import { Table } from "@/components/shadcn/table";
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
import { useParams, useRouter } from "next/navigation";
import { RoadmapData } from "@/interfaces/api-responses";
import axios from "axios";
import { Block } from "../../../interfaces/api-responses";

function Page() {
  const userouter = useRouter();
  let slug = useParams();

  const [roadmaps, setRoadmaps] = useState<RoadmapData[]>([]);

  const fetchRoadmaps = () => {
    axios
      .get(`/api/roadmap?category=${slug.category}`)
      .then((res) => {
        setRoadmaps(res.data.data);
      })
      .catch(() => {
        setRoadmaps([]);
      });
  };

  useEffect(fetchRoadmaps, []);
  console.log(roadmaps);
  return (
    <div className="px-5 py-5">
      <h1>Roadmaps</h1>
      <Table className="py-5">
        {/* <TableCaption className="py-5 px-5">A list of your recent invoices.</TableCaption> */}
        <TableHeader className="from-neutral-700">
          <TableRow>
            <TableHead>Career </TableHead>
            <TableHead>Start</TableHead>
            <TableHead>Time Taken⌛</TableHead>
            <TableHead className="text-right">Stars⭐</TableHead>
            <TableHead className="text-right ">Name🧑‍💻</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {roadmaps.map((v) => {
            return (
              <TableRow
                key={v.id}
                className="cursor-pointer"
                onClick={() =>
                  userouter.push(`/roadmaps/${v.category}/${v.slug}`)
                }
              >
                <TableCell className="font-medium">{v.name}</TableCell>
                <TableCell>{v.blocks[0].name}</TableCell>
                <TableCell>243 Day</TableCell>
                <TableCell className="text-right">3</TableCell>
                <TableCell className="text-right">{v.userName}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

export default Page;
