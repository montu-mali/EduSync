import { useDebounce } from "@poiler/utils";
import axios from "axios";
import { useState, useEffect } from "react";
import { useToast } from "../shadcn/use-toast";
import { Editor } from "./editor";
import { Input } from "@/components/shadcn/input";
import { CircleDot } from "lucide-react";

export default function AddRoadmapBlock(props: {
  index: number;
  data?: {
    name: string;
    content: string;
    assignment: string;
    aproxDays: number;
  };
  handleValueChange: (
    index: number,
    value?: string,
    name?: string,
    aproxDays?: number
  ) => void;
  handleAssignmentChange: (
    index: number,
    value?: string,
    name?: string
  ) => void;
}) {
  return (
    <>
      <div className="border-l-8 p-2  h-fit  relative">
        <CircleDot
          className="absolute left-[-20px] top-[-17px] text-muted "
          size={32}
          strokeWidth={4}
        />
        <div className="flex flex-col rounded-md  gap-4  py-3 pl-1 ">
          <div className="flex gap-3 items-center">
            <Input
              placeholder="Type your title here."
              className="  "
              onChange={(e) =>
                props.handleValueChange(props.index, undefined, e.target.value)
              }
              value={props.data?.name || ""}
            />
            <Input
              placeholder="Estimated Time In Week"
              className="w-25"
              type="number"
              onChange={(e) =>
                props.handleValueChange(
                  props.index,
                  undefined,
                  undefined,
                  Number(e.target.value)
                )
              }
              value={props.data?.aproxDays || undefined}
            />
          </div>
          <div className="border rounded-md">
            <p className="p-2 text-md">Add Content </p>
            <Editor
              index={props.index}
              handleValueChange={props.handleValueChange}
              content={props.data?.content || ""}
            />
          </div>
          <div className="border rounded-md">
            <p className="p-2 text-md">Add Assignment 📝</p>
            <Editor
              index={props.index}
              handleValueChange={props.handleAssignmentChange}
              content={props.data?.assignment || ""}
            />
          </div>
        </div>
      </div>
    </>
  );
}
