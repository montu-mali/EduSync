"use client";
import { Button } from "@/components/shadcn/button";
import { Input } from "@/components/shadcn/input";
import { Textarea } from "@/components/shadcn/textarea";
import { Toast } from "@/components/shadcn/toast";
import { Forum } from "@/interfaces/api-responses";
import { useUser } from "@clerk/nextjs";
import axios from "axios";
import React, { useEffect, useState } from "react";

import { useParams } from "next/navigation";
import { toast } from "@/components/shadcn/use-toast";
import Link from "next/link";

const Thread = () => {
  const [question, setQuestion] = useState("");
  const [concern, setConcern] = useState("");
  const { user } = useUser();
  const [subjectData, setSubjectData] = useState<any>();
  const [quetionData, setQuetionData] = useState([]);
  const [loading, setLoading] = useState(true);
  const qs = useParams();
  const subjectId = qs.thread.slice(0, 24);

  // console.log(subjectId);
  // console.log(qs.thread.slice(0, 24));

  const giveSubjectData = () => {
    setLoading(true);
    axios
      .get(`/api/forum?id=${subjectId}`)
      .then((req) => {
        setSubjectData(req.data.data);
      })
      .catch((err) => {
        console.log(err);
        toast({
          description: "Something went wrong while fetching data!",
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  };
  const giveQuetions = () => {
    setLoading(true);
    axios
      .get(`/api/forum?x=${subjectId}`)
      .then((req) => {
        setQuetionData(req.data.data);
      })
      .catch((err) => {
        console.log(err);
        toast({
          description: "Something went wrong while fetching data!",
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  };

  useEffect(giveSubjectData, []);
  useEffect(giveQuetions, []);

  const addQuetions = () => {
    if (!question || !concern) {
      toast({ title: "Please fill all Field!", variant: "destructive" });
    } else {
      axios
        .post("/api/forum/question", {
          quetion: question,
          concern: concern,
          subjectId: subjectId,
        })
        .then((req) => {
          toast({
            title: "Quetions Successfully Submit✅",
            variant: "default",
          });
          setQuestion("");
          setConcern("");
        })
        .catch((err) => {
          toast({ title: "Something went wrong!", variant: "destructive" });
          console.log(err);
        });

      window.location.reload();
    }
  };

  return (
    <div className="min-h-[90vh] flex">
      <div className="px-5 md:px-[5%] mt-5 lg:px-[15%] flex flex-col gap-0 mb-10 my-2 w-full">
        <div className="flex flex-col border-b pb-5">
          <h1 className="text-3xl text-center py-7 font-bold">Welcome</h1>
          <div className="border rounded-md p-3 py-4 flex flex-col gap-4 ">
            <h1 className="text-3xl font-bold">{subjectData?.title}</h1>
            <p className="text-lg">{subjectData?.describe}</p>
          </div>
        </div>
        <div className="mt-5">
          <h1 className="text-3xl text-center py-7 font-bold">
            Ask Your Question Here!
          </h1>
          <div className="py-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              {" "}
              <span>Question Title</span>
              <Input
                value={question}
                className="rounded-[5px] "
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <span>Elaborate Your Concern</span>
              <Textarea
                value={concern}
                className="rounded-[5px]"
                onChange={(e) => setConcern(e.target.value)}
              />
            </div>
            <Button onClick={addQuetions} className="w-fit">
              Submit
            </Button>
          </div>
        </div>
        <div>
          <h1 className="text-3xl text-center py-5 font-bold">
            Asked Questions
          </h1>
          <div className="grid gap-3">
            {quetionData?.map((e: any) => (
              <div key={e.id} className="border p-3 rounded-[8px] ">
                <Link
                  href={`/forum/${subjectId}/${e.id}`}
                  className="text-2xl "
                >
                  {e.quetion}
                </Link>
                <p>{e.concern}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Thread;
