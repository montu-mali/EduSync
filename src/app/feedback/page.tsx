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
import UserFeedback from "@/components/custom/UserFeedback";

const page = () => {
  return (
    <div className="min-h-[90vh] flex">
      <div className="w-full h-full relative grid items-center px-4 gap-5  justify-center  md:flex ">
        <div className="imgs relative  w-full px-10 flex justify-center  items-center md:w-[40%]">
          <img
            src="/feedback.svg"
            className="select-none pointer-events-none moveUpDown w-full"
            alt="illustration"
          />
          <img
            src="/pattern.svg"
            className="absolute select-none pointer-events-none home-pattern top-0 w-full"
            alt="pattern"
          />
        </div>
        <div className="w-full p-3 md:w-[45%] md:min-h-[100vh] md:p-10 items-center  ">
          <div className=" md:mt-[150px]">
            <h2 className="text-4xl font-bold text-pink-600 ">FEEDBACK </h2>
            <p className="text-wrap mt-5 italic">
              Help us shape the future of our website! Share your feedback on
              features, suggestions, or issues you have encountered. Your input
              guides our technical roadmap, ensuring a seamless and innovative
              online experience. Thank you for being a vital part of our
              development journey.
            </p>
            <FeedbackForm />
            {/* <Button className="mt-10">feedback</Button> */}
          </div>
          <div>
            <UserFeedback />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
