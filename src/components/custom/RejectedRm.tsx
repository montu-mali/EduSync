import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shadcn/accordion";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";
import { ScrollArea } from "@/components/shadcn/scroll-area";
import ApproveRow from "./approve-row";
import { RoadmapData } from "@/interfaces/api-responses";
import axios from "axios";
import { toast } from "sonner";
import { Toast } from "../shadcn/toast";
import RejectRow from "./Reject-row";
import { formatDistanceToNow } from "date-fns";

const RejectedRm = () => {
  const [roadmap, setRoadmap] = useState<RoadmapData[]>();
  const [loading, setLoading] = useState(true);

  const fetchRoadmaps = () => {
    setLoading(true);
    axios
      .get(`/api/admin/submitions`)
      .then((res) => {
        setRoadmap(res.data.reject);
      })
      .catch(() => {
        Toast({
          title: "Something went wrong while fetching data!",
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  };
  useEffect(fetchRoadmaps, []);

  console.log(roadmap);

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>Rejected Roadmap</AccordionTrigger>
        <AccordionContent>
          <div className="border rounded-md">
            <ScrollArea className="h-[250px] w-full rounded-md border ">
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
                    <TableHead></TableHead>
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
                          {e.userName === "montumali" ? "EduSync" : e.userName}
                        </TableCell>
                        <TableCell>
                          {formatDistanceToNow(e.createdAt, {
                            addSuffix: true,
                          })}
                        </TableCell>
                        <TableCell>
                          <RejectRow {...e} />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </ScrollArea>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default RejectedRm;
