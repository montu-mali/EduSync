import { useDebounce } from "@poiler/utils";
import axios from "axios";
import { useState, useEffect } from "react";
import { useToast } from "../shadcn/use-toast";
import { Input } from "../shadcn/input";
import { Editor } from "./editor";
import { Trash2 } from "lucide-react";

export default function AddRoadmapBlock(props: {
  index: number;
  roadmapId?: string;
  removeBlock: (index: number) => void;

}) {
  const [value, setValue] = useState("");
  const [name, setName] = useState("");
  const { toast } = useToast();

  

  const handleSave = () => {
    if (!value || !name) {
      return toast({ title: "Please enter title and content" });
    }
    axios
      .post("/api/roadmap/block/create", {
        name,
        content: value,
        roadmapId: props.roadmapId,
      })
      .then((res) => {
        console.log(res);
        toast({ title: "Roadmap created successfully" });
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    if (!props.roadmapId) return;
    handleSave();
  }, [props.roadmapId]);

  const saveToLoaclStorage = useDebounce(() => {
    if (!value) return;
    localStorage.setItem(
      `editor_content-${props.index}`,
      JSON.stringify({ name, value })
    );
  }, 1000);

  useEffect(saveToLoaclStorage, [value, name]);

  // useEffect(() => {
  //   const content = localStorage.getItem(`editor_content-${props.index}`);
  //   if (content) setValue(JSON.parse(content).value);
  //   if (content) setName(JSON.parse(content).name);
  // }, []);

  return (
    <div className="border p-4 ">
      <div className="flex align-middle place-items-center">
        <Input
          placeholder="Type your title here."
          className="mb-2"
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
        <Trash2
          onClick={() => {
            props.removeBlock(props.index);
          }}
          className="m-auto mb-4 ml-2 text-red-800 black cursor-pointer"
        />
      </div>
      <Editor setValue={setValue} value={value} />
    </div>
  );
}
