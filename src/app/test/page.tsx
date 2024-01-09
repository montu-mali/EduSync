"use client";

import { Editor } from "@/components/custom/editor";
import { Input } from "@/components/shadcn/input";
import React, { useEffect, useState } from "react";
import { useDebounce } from "@poiler/utils";
import { Button } from "@/components/shadcn/button";
import { PlusCircle } from "lucide-react";
import axios from "axios";
import { useAuth } from "@clerk/nextjs";
import { useToast } from "@/components/shadcn/use-toast";
import AddRoadmapBlock from "@/components/custom/add-roadmap-block";

export default function Page() {
  const [count, setCount] = useState(1);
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

  useEffect(() => {
    if (!count || count === 1) return;
    localStorage.setItem("editor_count", count.toString());
  }, [count]);

  useEffect(() => {
    const count = localStorage.getItem("editor_count");
    if (count) setCount(Number(count));
  }, []);

  return (
    <section className="p-4 max-w-[1000px] mx-auto">
      <Input
        placeholder="Enter roadmap name here"
        className="mb-6 h-12"
        onChange={(e) => {
          setForm((prev) => ({ ...prev, name: e.target.value }));
        }}
      />
      {Array.from({ length: count }).map((_, i) => (
        <AddRoadmapBlock key={i} index={i} roadmapId={roadmapId} />
      ))}

      <Button
        variant={"outline"}
        className="mt-4"
        onClick={() => setCount((prevCount) => prevCount + 1)}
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
