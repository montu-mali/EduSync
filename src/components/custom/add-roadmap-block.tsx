import { useDebounce } from "@poiler/utils";
import axios from "axios";
import { useState, useEffect } from "react";
import { useToast } from "../shadcn/use-toast";
import { Input } from "../shadcn/input";
import { Editor } from "./editor";

export default function AddRoadmapBlock(props: {
  index: number;
  roadmapId?: string;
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
    localStorage.setItem(`editor_content-${props.index}`, value);
  }, 1000);

  useEffect(saveToLoaclStorage, [value]);

  useEffect(() => {
    const content = localStorage.getItem(`editor_content-${props.index}`);
    if (content) setValue(content);
  }, []);

  return (
    <div className="border p-4 ">
      <Input
        placeholder="Type your title here."
        className="mb-2"
        onChange={(e) => setName(e.target.value)}
      />
      <Editor setValue={setValue} value={value} />
    </div>
  );
}
