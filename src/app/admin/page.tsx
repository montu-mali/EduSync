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
<<<<<<< HEAD
<<<<<<< HEAD
import Loader from "@/components/custom/loader";
import { set } from "date-fns";
=======
>>>>>>> main
=======
import Loader from "@/components/custom/loader";
import { set } from "date-fns";
>>>>>>> main

const Admin = () => {
  const [roadmap, setRoadmap] = useState<RoadmapData[]>();
  const [loading, setLoading] = useState(true);

  const fetchRoadmaps = () => {
    setLoading(true);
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
      .finally(() => setLoading(false));
  };

  useEffect(fetchRoadmaps, []);
  // if (!roadmap) return null;
  if (loading)
    return (
      <div className="flex justify-center items-center h-[650px] w-full">
        <Loader />
      </div>
    );
  return (
<<<<<<< HEAD
<<<<<<< HEAD
    <div className="grid gap-10  md:flex mt-10  flex-cols-2 px-4 md:gap-3">
=======
    <div className=" mt-10 flex  grid-cols-2 px-4 gap-2">
>>>>>>> main
=======
    <div className="grid gap-10  md:flex mt-10  flex-cols-2 px-4 md:gap-3">
>>>>>>> main
      <div className="border rounded-md p-3 h-fit w-full h-40">
        <Analysis />
      </div>
      <div className="border rounded-md h-fit  w-full ">
        <Table>
<<<<<<< HEAD
<<<<<<< HEAD
          <TableCaption className="p-6">Not any Pendding Roadmap.</TableCaption>
=======
          {roadmap.length === 0 ? (
            <TableCaption className="py-5">No Roadmaps Found.</TableCaption>
          ) : null}
>>>>>>> main
=======
          <TableCaption className="p-6">Not any Pendding Roadmap.</TableCaption>
>>>>>>> main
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

<<<<<<< HEAD
<<<<<<< HEAD
          <TableBody className="w-fit h-fit">
            {roadmap?.map((e, i) => {
=======
          <TableBody className="w-full">
            {roadmap.map((e, i) => {
>>>>>>> main
=======
          <TableBody className="w-fit h-fit">
            {roadmap?.map((e, i) => {
>>>>>>> main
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
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Admin;
