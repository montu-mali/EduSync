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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shadcn/accordion";

import { RoadmapData } from "@/interfaces/api-responses";
import axios from "axios";
import { toast } from "@/components/shadcn/use-toast";
import ApproveRow from "@/components/custom/approve-row";
import Analysis from "@/components/custom/Analysis";
import Loader from "@/components/custom/loader";
import { formatDistanceToNow, set } from "date-fns";
import RejectedRm from "@/components/custom/RejectedRm";
import ContactData from "@/components/custom/ContactData";
import FeedbackData from "@/components/custom/FeedbackData";
import AddForumData from "@/components/custom/Add-forum-data";

const Admin = () => {
  const [roadmap, setRoadmap] = useState<RoadmapData[]>();
  const [loading, setLoading] = useState(true);

  const fetchRoadmaps = () => {
    setLoading(true);
    axios
      .get(`/api/admin/submitions`)
      .then((res) => {
        setRoadmap(res.data.pending);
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

  return (
    <div className="min-h-[90vh] flex">
      {loading ? (
        <div className="flex justify-center items-center h-[650px] w-full">
          <Loader />
        </div>
      ) : (
        <div className="w-full h-full">
          {" "}
          <div className="grid grid-cols-1 gap-5 my-10  md:grid-cols-2  flex-cols-2 px-4 md:gap-3">
            <div className="border rounded-md p-3 h-fit w-full h-40">
              <Analysis />
            </div>
            <div className=" h-fit  w-full flex flex-col gap-7 ">
              <div className="border rounded-md">
                <Table>
                  {roadmap?.length === 0 && (
                    <TableCaption className="p-6">
                      Not any Pendding Roadmap.
                    </TableCaption>
                  )}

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
                  <TableBody className="w-fit h-fit">
                    {roadmap?.map((e, i) => {
                      return (
                        <TableRow key={e.id} className="cursor-pointer w-full">
                          <TableCell className="= font-medium ">
                            {i + 1}
                          </TableCell>
                          <TableCell>{e.name}</TableCell>
                          <TableCell>
                            {e.userName === "montumali"
                              ? "EduSync"
                              : e.userName}
                          </TableCell>
                          <TableCell>
                            {formatDistanceToNow(e.createdAt, {
                              addSuffix: true,
                            })}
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
              <div className="p-1">
                <RejectedRm />
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <div className="p-1">
                <ContactData />
              </div>
              <div className="p-1">
                <FeedbackData />
              </div>
            </div>
            <div>
              <div className="p-1">
                <AddForumData />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
