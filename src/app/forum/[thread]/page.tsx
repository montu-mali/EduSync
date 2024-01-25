import { Button } from "@/components/shadcn/button";
import { Input } from "@/components/shadcn/input";
import { Textarea } from "@/components/shadcn/textarea";
import React from "react";

const Thread = () => {
  return (
    <div className="min-h-[90vh] flex">
      <div className="px-5 md:px-[5%] mt-5 lg:px-[15%] flex flex-col gap-20 my-5">
        <div className="flex flex-col ">
          <h1 className="text-3xl text-center py-7 font-bold">Welcome</h1>
          <div className="border rounded-md p-3 py-4 flex flex-col gap-4 ">
            <h1 className="text-3xl font-bold">PHP</h1>
            <p className="text-lg">
              PHP(short for Hypertext PreProcessor) is the most widely used open
              source and general purpose server side scripting language used
              mainly in web development to create dynamic websites and
              applications. It was developed in 1994 by Rasmus Lerdorf. A survey
              by W3Tech shows that almost 79% of the website
            </p>
          </div>
        </div>
        <div>
          <h1 className="text-3xl text-center py-7 font-bold">
            Ask Your Question Here!
          </h1>
          <div className="py-10 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              {" "}
              <span>Question Title</span>
              <Input className="rounded-[5px]" />
            </div>
            <div className="flex flex-col gap-2">
              <span>Elaborate Your Concern</span>
              <Textarea className="rounded-[5px]" />
            </div>
            <Button className="w-fit">Submit</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Thread;
