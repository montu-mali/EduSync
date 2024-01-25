import { Button } from "@/components/shadcn/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/shadcn/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shadcn/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shadcn/accordion";
import parser from "html-react-parser";
import React, { useEffect, useRef, useState } from "react";
import { TableCell, TableRow } from "../shadcn/table";
import { RoadmapData } from "@/interfaces/api-responses";
import { categories } from "@/constant/catogories";
import axios from "axios";
import { toast } from "../shadcn/use-toast";
import { Check, Eye, X } from "lucide-react";
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import { Input } from "../shadcn/input";
import { useRouter } from "next/navigation";

function ApproveRow(props: RoadmapData) {
  const [roadmap, setRoadmap] = useState<RoadmapData[]>();
  const [category, setCategory] = useState<string | undefined>(undefined);
  const [customCategory, setCustomCategory] = useState<string | undefined>(
    undefined
  );
  const router = useRouter();

  const fetchRoadmaps = () => {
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
      .finally(() => {});
  };

  const handleApprove = () => {
    if (!category && !customCategory) {
      toast({
        description: "Select The Category",
        variant: "destructive",
      });
      return;
    }
    axios
      .put("/api/admin/approve", {
        id: props.id,
        category: customCategory || category,
      })
      .then((res) => {
        toast({ description: "Approved Roadmap" });
        fetchRoadmaps();
        window.location.reload();
      })
      .catch(() => {
        toast({ description: "Error", variant: "destructive" });
      });
    window.location.reload();
  };
  const handleReject = () => {
    axios
      .put("/api/admin/reject", {
        id: props.id,
      })
      .then((res) => {
        toast({
          description: "Rejected Roadmap",
          variant: "destructive",
        });
        fetchRoadmaps();
        window.location.reload();
      })
      .catch(() => {
        toast({ description: "Error", variant: "destructive" });
      });
  };

  useEffect(fetchRoadmaps, []);
  if (!roadmap) return null;

  return (
    <Dialog>
      <DialogTrigger asChild className="w-full">
        <Button className="w-10 p-2 h-10">
          <Eye color="#fff" />
        </Button>
      </DialogTrigger>
      <DialogContent className=" max-h-[90vh] overflow-y-auto overflow-x-hidden ">
        <DialogHeader>
          <DialogTitle>Review Roadmap</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="">Created By : {props.userName}</div>
          <div className="">Submite At : {props.createdAt}</div>
          <div className="">Roadmap Name : {props.name}</div>
          <div className="">Total blocks : {props.blocks.length}</div>
        </div>
        <div className=" border p-5">
          <h2 className="text-1xl">All Blocks :)</h2>
          {props.blocks.map((v, i) => (
            <Accordion
              key={i}
              className="outline-none"
              type="single"
              collapsible
            >
              <AccordionItem value="item-1">
                <AccordionTrigger className="outline-none">
                  {v.name}
                </AccordionTrigger>
                <AccordionContent className="roadmap-content roadmap-content-mini ">
                  {/* {parser(v.content)} */}
                  <Accordion type="single" collapsible>
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Content & Resource</AccordionTrigger>
                      <AccordionContent>{parser(v.content)}</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                  {v.assignment && (
                    <Accordion type="single" collapsible>
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Assignment</AccordionTrigger>
                        <AccordionContent>
                          {parser(v.assignment)}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  )}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
        </div>

        <DialogFooter className="mt-8 gap-10">
          <Select onValueChange={(e) => setCategory(e)}>
            <SelectTrigger className="w-fit mr-auto ">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((v, i) => (
                <SelectItem value={v} key={i}>
                  {v}
                </SelectItem>
              ))}
              <SelectItem value="Custom">Custom</SelectItem>
            </SelectContent>
          </Select>
          {category === "Custom" && (
            <Input
              autoFocus
              onChange={(e: any) => setCustomCategory(e.target.value)}
              className="bg-transparent outline-none"
              type="text"
              placeholder="Custom"
            />
          )}
          <div className="flex gap-2">
            <Button
              onClick={handleReject}
              type="button"
              variant={"destructive"}
            >
              Reject
            </Button>
            <Button onClick={handleApprove} type="submit">
              Approved
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ApproveRow;
