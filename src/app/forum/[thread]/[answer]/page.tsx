"use client";
import { Button } from "@/components/shadcn/button";
import { Textarea } from "@/components/shadcn/textarea";
import React, { useEffect, useState } from "react";
import { toast } from "@/components/shadcn/use-toast";
import axios from "axios";
import { useParams } from "next/navigation";
import Link from "next/link";

const Answer = () => {
  const [answer, setAnswer] = useState("");
  const qs = useParams();
  const quetionId = qs.thread.slice(0, 24);
  const [quetion, setQuetion] = useState({});
  const [answerData, setAnswerData] = useState([]);

  const [loading, setLoading] = useState(true);

  const addQuetions = () => {
    if (!answer) {
      toast({ title: "Please fill all Field!", variant: "destructive" });
    } else {
      axios
        .post("/api/forum/answer", {
          answer: answer,
          questionId: quetionId,
        })
        .then((req) => {
          toast({
            title: "Quetions Successfully Submit✅",
            variant: "default",
          });
          setAnswer("");
        })
        .catch((err) => {
          toast({ title: "Something went wrong!", variant: "destructive" });
          console.log(err);
        });

      window.location.reload();
    }
  };
  const giveAnswerData = () => {
    setLoading(true);
    axios
      .get(`/api/forum?qi=${quetionId}`)
      .then((req) => {
        setAnswerData(req.data.data);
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
  useEffect(giveAnswerData, []);

  const giveQuetion = () => {
    setLoading(true);
    axios
      .get(`/api/forum?oneq=${quetionId}`)
      .then((req) => {
        setQuetion(req.data.data);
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
  useEffect(giveQuetion, []);

  return (
    <div className="min-h-[90vh] flex">
      <div className="px-5 md:px-[5%] mt-5 lg:px-[15%] flex flex-col gap-0 mb-10 my-2 w-full">
        {/* <div className="border rounded-md p-3 py-4 flex flex-col gap-4 ">
          <h1 className="text-3xl font-bold">Quention :</h1>
          <p className="text-lg">Description</p>
        </div> */}
        <div className="mt-5">
          <h1 className="text-3xl text-center py-7 font-bold">Discussions</h1>
          <div className="py-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span>Enter Your Answer</span>
              <Textarea
                value={answer}
                className="rounded-[5px]"
                onChange={(e) => setAnswer(e.target.value)}
              />
            </div>
            <Button onClick={addQuetions} className="w-fit">
              Add Answer
            </Button>
          </div>
        </div>
        <div>
          <h1 className="text-3xl text-center py-5 font-bold">
            Asked Questions
          </h1>
          <div className="grid gap-3">
            {answerData?.map((e: any) => (
              <div key={e.id} className="border p-3 rounded-[8px] ">
                <p>{e.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Answer;
