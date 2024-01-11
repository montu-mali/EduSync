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
import { RoadmapData } from "@/interfaces/api-responses";
import axios from "axios";
import { toast } from "@/components/shadcn/use-toast";
import ApproveRow from "@/components/custom/approve-row";
import Analysis from "@/components/custom/Analysis";

const Admin = () => {
  const [roadmap, setRoadmap] = useState<RoadmapData[]>();

  const fetchRoadmaps = () => {
    console.log(roadmap);
    axios
      .get(`/api/admin/submitions`)
      .then((res) => {
        setRoadmap(res.data.data);
      })
      .catch(() => {
        toast({
          description: "Something went wrong while fetching data!",
          variant: "destructive",
        });
      })
      .finally(() => {});
  };

  useEffect(fetchRoadmaps, []);
  if (!roadmap) return null;
  return (
    <div className=" mt-10 flex  grid-cols-2 px-4 gap-2">
      <div className="border rounded-md p-3 h-fit w-full h-40">
        <Analysis />
      </div>
      <div className="border rounded-md h-fit  w-full ">
        <Table>
          {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Sr.No</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Submiter</TableHead>
              <TableHead>Submited At</TableHead>
              {/* <TableHead>klklkl</TableHead> */}
              <TableHead>Blocks</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody className="w-full">
            {roadmap.length === 0 ? (
              <div className="flex justify-start w-full ">
                <p className="text-center w-full p-3 m-auto ">
                  No Roadmaps found
                </p>
              </div>
            ) : (
              <>
                {roadmap.map((e, i) => {
                  return (
                    <TableRow key={e.id} className="cursor-pointer w-full">
                      <TableCell className="= font-medium ">{i + 1}</TableCell>
                      <TableCell>{e.name}</TableCell>
                      <TableCell>
                        {e.userName === "montumali" ? "EduSync" : e.userName}
                      </TableCell>
                      <TableCell>
                        {new Date(e.createdAt).getDate()}/
                        {new Date(e.createdAt).getMonth() + 1}/
                        {new Date(e.createdAt).getFullYear()}
                      </TableCell>
                      <TableCell className="">{e.blocks.length}</TableCell>
                      <TableCell>
                        <ApproveRow {...e} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Admin;
