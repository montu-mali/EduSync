import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/shadcn/dialog";
import FeedbackForm from "@/components/custom/FeedbackForm";
import { Button } from "@/components/shadcn/button";

const page = () => {
  return (
    <div className="w-full h-[calc(100vh_-_72px)] relative grid items-center px-4 gap-5  justify-center  md:flex ">
      <div className="imgs relative w-[80%] flex justify-center md:w-[40%]">
        <img
          src="/feedback.svg"
          className="select-none pointer-events-none w-full"
          alt="illustration"
        />
        <img
          src="/pattern.svg"
          className="absolute select-none pointer-events-none home-pattern top-0 w-full"
          alt="pattern"
        />
      </div>

      <div className="w-[45%]  h-[80%] p-10  ">
        <h2 className="text-4xl font-bold text-pink-600 ">FEEDBACK </h2>
        <p className="text-wrap mt-5 italic">
          Help us shape the future of our website! Share your feedback on
          features, suggestions, or issues you have encountered. Your input
          guides our technical roadmap, ensuring a seamless and innovative
          online experience. Thank you for being a vital part of our development
          journey.
        </p>
        <FeedbackForm />
        {/* <Button className="mt-10">feedback</Button> */}
      </div>
    </div>
  );
};

export default page;
