"use client";
import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shadcn/accordion";
import axios from "axios";
import { FeedBack } from "@/interfaces/api-responses";
import { toast } from "../shadcn/use-toast";
import { ScrollArea } from "@/components/shadcn/scroll-area";
import { Star } from "lucide-react";
import { Span } from "next/dist/trace";
import Loader from "./loader";
import { format, formatDistanceToNow } from "date-fns";

const UserFeedback = () => {
  const [feedback, setFeedback] = useState<FeedBack[]>();
  const [loading, setLoading] = useState(true);

  const feedbackData = () => {
    setLoading(true);
    axios
      .get("/api/feedback")
      .then((req) => {
        setFeedback(req.data.data);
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

  useEffect(feedbackData, []);
  // console.log(feedback);

  const review = (key: any) => {
    switch (key) {
      case 3:
        return <span>Neutral</span>;
      case 4:
        return <span>Satisfied</span>;
      case 5:
        return <span>Very Satisfied</span>;
      default:
        return <span></span>;
    }
  };

  return (
    <div>
      <Accordion type="single" collapsible className="mt-10">
        <AccordionItem value="item-1">
          <AccordionTrigger>Show User Feedback</AccordionTrigger>
          <AccordionContent className="grid gap-2">
            {!feedback ? (
              <div className="flex justify-center">
                <Loader />
              </div>
            ) : (
              <ScrollArea className="h-[250px] w-[100%] rounded-md border p-4 ">
                {feedback?.map((e: any) => {
                  return (
                    <div
                      key={e.id}
                      className="flex flex-col border-b rounded p-2 gap-2 mb-2"
                    >
                      <div className="flex gap-3 items-center">
                        <img
                          className="w-8 rounded-[50%]"
                          src={e.UserImage}
                          alt=""
                        />
                        {e.name ? (
                          <span>{e.name}</span>
                        ) : (
                          <span>{e.userName}</span>
                        )}
                        {/* <span>{e.userName}</span> */}
                      </div>
                      <div className="flex items-center text-5 mt-1 gap-3">
                        <div className="flex">
                          <Star className="h-[18px]" />(
                          <span className="">{e.rating}</span>)
                        </div>
                        <div>{review(e.rating)}</div>
                      </div>
                      <div>
                        <p>
                          Reviewed in India on{" "}
                          {format(e.createdAt, "d MMMM yyyy")}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">{e.review}</p>
                      </div>
                    </div>
                  );
                })}
              </ScrollArea>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default UserFeedback;
