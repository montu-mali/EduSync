"use client";

import { Editor } from "@/components/custom/editor";
import { Input } from "@/components/shadcn/input";
import React, { useEffect, useMemo, useState } from "react";
import { useDebounce } from "@poiler/utils";
import { Button } from "@/components/shadcn/button";
import { PlusCircle } from "lucide-react";
import axios from "axios";
import { useAuth } from "@clerk/nextjs";
import { useToast } from "@/components/shadcn/use-toast";
import AddRoadmapBlock from "@/components/custom/add-roadmap-block";

export default function Page() {
  const [editors, setEditors] = useState<number[]>([0]);
  const [form, setForm] = useState({ name: "" });
  const { userId } = useAuth();
  const { toast } = useToast();
  const [roadmapId, setRoadmapId] = useState<string | undefined>();

  const handleSave = () => {
    axios
      .post("/api/roadmap/create", {
        name: form.name,
        userId: userId,
      })
      .then((res) => {
        setRoadmapId(res.data.data.id);
        toast({ title: "Roadmap created successfully" });
      })
      .catch((err) => {
        console.log(err);
      });
  };

  console.log(editors);

  // useEffect(() => {
  //   if (!count || count === 1) return;
  //   localStorage.setItem("editor_count", count.toString());
  // }, [count]);

  // useEffect(() => {
  //   const count = localStorage.getItem("editor_count");
  //   if (count) setCount(Number(count));
  // }, []);

  // useEffect(() => {
  //   setEditors(Array.from({ length: count }));
  // }, [count]);

  const handleBlockAdd = (i: number) => {
    setEditors((prev) => [...prev, i]);
  };

  const removeBlock = (i: number) => {
    // console.log();

    setEditors((prev) => prev.filter((v) => v !== i));
  };

  return (
    <section className="p-4 max-w-[1000px] mx-auto">
      <Input
        placeholder="Enter roadmap name here"
        className="mb-6 h-12"
        onChange={(e) => {
          setForm((prev) => ({ ...prev, name: e.target.value }));
        }}
      />
      {editors.map((_, i) => (
        <AddRoadmapBlock
          removeBlock={removeBlock}
          key={_}
          index={_}
          roadmapId={roadmapId}
        />
      ))}

      <Button
        variant={"outline"}
        className="mt-4"
        onClick={() => handleBlockAdd(editors.length)}
      >
        <PlusCircle size={20} className="mr-2" />
        Add
      </Button>

      <Button onClick={handleSave} className="block mt-10 mx-auto">
        Create Roadmap
      </Button>
    </section>
  );
}
