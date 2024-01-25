import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shadcn/accordion";
import { ScrollArea } from "@/components/shadcn/scroll-area";
import axios from "axios";
import { toast } from "../shadcn/use-toast";
import { Contact } from "@/interfaces/api-responses";
import { formatDistanceToNow } from "date-fns";

const ContactData = () => {
  const [contact, setContact] = useState<Contact[]>();
  const [loading, setLoading] = useState(true);

  const feedbackData = () => {
    setLoading(true);
    axios
      .get("/api/contact")
      .then((req) => {
        setContact(req.data.data);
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
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>Contact Details</AccordionTrigger>
        <AccordionContent>
          <ScrollArea className="h-[200px] w-full rounded-md border p-4">
            <div className="flex flex-col gap-2">
              {contact?.map((e) => (
                <div
                  key={e.id}
                  className="flex flex-wrap border rounded-md p-2 gap-2"
                >
                  <span className="min-w-[40%]">
                    <b>Name : </b>
                    {e.name}
                  </span>
                  <span className="min-w-[40%]">
                    <b>Email :</b>
                    <i>
                      <a href={`mailto:${e.email}`}> {e.email}</a>
                    </i>{" "}
                  </span>
                  <span className="min-w-[40%]">
                    <b>Massage At : </b>{" "}
                    {formatDistanceToNow(e.createdAt, {
                      addSuffix: true,
                    })}
                  </span>
                  <span className="min-w-[40%]">
                    <b>UserName : </b>
                    {e.userName}
                  </span>
                  <span className="min-w-[100%]">
                    <b>Massage :</b> {e.content}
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

export default ContactData;
