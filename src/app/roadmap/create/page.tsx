"use client";

import { Input } from "@/components/shadcn/input";
import React, { useState } from "react";
import { Button } from "@/components/shadcn/button";
import { Blocks, PlusCircle } from "lucide-react";
import axios from "axios";
import { useAuth, useUser } from "@clerk/nextjs";
import { useToast } from "@/components/shadcn/use-toast";
import AddRoadmapBlock from "@/components/custom/add-roadmap-block";
import { useRouter } from "next/navigation";

interface FormInput {
  name: string;
  blocks: {
    name: string;
    content: string;
    assignment: string;
    aproxDays: number;
  }[];
}

export default function Page() {
  const [form, setForm] = useState<FormInput>({
    name: "",
    blocks: [{ content: "", name: "", assignment: "", aproxDays: 0 }],
  });
  const { userId, has } = useAuth();
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();

  const handleSave = () => {
    axios
      .post("/api/roadmap/create", {
        name: form.name,
        userId: userId,
        userName: user?.username,
        blocks: form.blocks,
      })
      .then((res) => {
        toast({
          title: "Roadmap created successfully ✅",
          variant: "default",
        });
        router.refresh();
        window.location.reload();
      })
      .catch((err) => {
        toast({ title: "Something went wrong!", variant: "destructive" });
      });
  };

  // useEffect(() => {
  //   if (!count || count === 1) return;
  //   localStorage.setItem("editor_count", count.toString());
  // }, [count]);

  // useEffect(() => {
  //   const count = localStorage.getItem("editor_count");
  //   if (count) setCount(Number(count));
  // }, []);

  const handleContentChange = (
    index: number,
    value?: string,
    name?: string,
    aproxDays?: number
  ) => {
    const blocks = [...form.blocks];
    if (value) {
      blocks[index] = { ...blocks[index], content: value };
    }
    if (name) {
      blocks[index] = { ...blocks[index], name: name };
    }
    if (aproxDays) {
      blocks[index] = { ...blocks[index], aproxDays: aproxDays };
    }
    setForm((prev) => ({ ...prev, blocks }));
  };

  const handleAssignmentChange = (
    index: number,
    value?: string,
    name?: string
  ) => {
    const blocks = [...form.blocks];
    if (value) {
      blocks[index] = { ...blocks[index], assignment: value };
    }
    if (name) {
      blocks[index] = { ...blocks[index], name: name };
    }
    setForm((prev) => ({ ...prev, blocks }));
  };

  return (
    <div className="min-h-[90vh] w-full">
      <section className="p-4 max-w-[1000px] mx-auto">
        <div className="p-3 mb-5">
          <Input
            placeholder="Enter roadmap name here"
            className="mb-6 h-12 "
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
            }}
          />
        </div>
        {form.blocks.map((_data, i) => (
          <AddRoadmapBlock
            key={i}
            index={i}
            data={_data}
            handleValueChange={handleContentChange}
            handleAssignmentChange={handleAssignmentChange}
          />
        ))}

        <Button
          variant={"outline"}
          className="mt-4"
          onClick={() =>
            setForm((prev) => ({
              ...prev,
              blocks: [
                ...prev.blocks,
                { name: "", content: "", assignment: "", aproxDays: 0 },
              ],
            }))
          }
        >
          <PlusCircle size={20} className="mr-2" />
          Add
        </Button>

        <Button onClick={handleSave} className="block mt-10 mx-auto">
          Create Roadmap
        </Button>
      </section>
    </div>
  );
}
