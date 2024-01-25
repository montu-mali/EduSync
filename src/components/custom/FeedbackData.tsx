import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shadcn/accordion";
import { ScrollArea } from "@/components/shadcn/scroll-area";
import { FeedBack } from "@/interfaces/api-responses";
import axios from "axios";
import { toast } from "../shadcn/use-toast";
import { Contact } from "@/interfaces/api-responses";
import { formatDistanceToNow } from "date-fns";

const FeedbackData = () => {
  const [feedBack, setFeedBack] = useState<FeedBack[]>();
  const [loading, setLoading] = useState(true);

  const GetfeedbackData = () => {
    setLoading(true);
    axios
      .get("/api/feedback")
      .then((req) => {
        setFeedBack(req.data.data);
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

  useEffect(GetfeedbackData, []);

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>FeedBack Details</AccordionTrigger>
        <AccordionContent>
          <ScrollArea className="h-[200px] w-full rounded-md border p-4">
            <div className="flex flex-col gap-2">
              {feedBack?.map((e: any) => (
                <div
                  key={e.id}
                  className="flex flex-wrap border rounded-md p-2 gap-2"
                >
                  <span className="min-w-[40%]">
                    <b>Name :</b> {e.name}
                  </span>
                  <span className="min-w-[40%]">
                    <b>Rating :</b> {e.rating}
                    <i></i>
                  </span>
                  <span className="min-w-[40%]">
                    <b>FeedBack At :</b>{" "}
                    {formatDistanceToNow(e.createdAt, {
                      addSuffix: true,
                    })}
                  </span>
                  <span className="min-w-[40%]">
                    <b>UserName :</b> {e.userName}
                  </span>
                  <span className="min-w-[100%]">
                    <b>Review :</b>
                    <i>{e.review}</i>
                  </span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default FeedbackData;
