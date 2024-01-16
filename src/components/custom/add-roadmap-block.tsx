import { useDebounce } from "@poiler/utils";
import axios from "axios";
import { useState, useEffect } from "react";
import { useToast } from "../shadcn/use-toast";
import { Input } from "../shadcn/input";
import { Editor } from "./editor";

export default function AddRoadmapBlock(props: {
  index: number;
  data?: { name: string; content: string };
  handleValueChange: (index: number, value?: string, name?: string) => void;
}) {
  return (
    <div className="border p-4 ">
      <div className="flex gap-5">
        <Input
          placeholder="Type your title here."
          className="mb-2 "
          onChange={(e) =>
            props.handleValueChange(props.index, undefined, e.target.value)
          }
          value={props.data?.name || ""}
        />
        <Input
          placeholder="Estimated Time In Week"
          className="mb-2 w-30"
          type="number"
        />
      </div>
      <Editor
        index={props.index}
        handleValueChange={props.handleValueChange}
        content={props.data?.content || ""}
      />
    </div>
  );
}
