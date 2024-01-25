"use client";
import React, { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/shadcn/dialog";
import { Button } from "../shadcn/button";
import { Input } from "../shadcn/input";
import { Textarea } from "../shadcn/textarea";
import { toast } from "../shadcn/use-toast";
import axios from "axios";
import { useUser } from "@clerk/nextjs";

const FeedbackForm = () => {
  const [rating, setRating] = useState<number>(0);
  const [review, setReview] = useState("");
  const { user } = useUser();
  let key = 0;
  const Emoji = (key: number) => {
    switch (key) {
      case 0:
        return "👆";
      case 1:
        return "😥";
      case 2:
        return "☹️";
      case 3:
        return "😐";
      case 4:
        return "😀";
      case 5:
        return "🤩";
      default:
        return "🤩";
    }
  };

  const addFeedback = () => {
    if (!rating || !review) {
      toast({ title: "Please fill all Field!", variant: "destructive" });
    } else {
      axios
        .post("api/feedback", {
          rating: rating,
          review: review,
          userId: user?.id,
          userName: user?.username,
          name: user?.fullName,
          UserImage: user?.imageUrl,
        })
        .then((req) => {
          toast({
            title: "FeedBack Successfully ✅",
            variant: "default",
          });
          setRating(0);
          setReview("");
        })
        .catch((err) => {
          toast({ title: "Something went wrong!", variant: "destructive" });
          console.log(err);
        });

      window.location.reload();
    }
  };
  return (
    <div>
      <Dialog>
        <DialogTrigger>
          <Button className="mt-10">feedback</Button>{" "}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader className="grid justify-center">
            <DialogTitle className="text-2xl mb-5">
              {" "}
              <h1 className="text-2xl text-center bold">Contact</h1>
            </DialogTitle>
            <DialogDescription className=" px-5 rounded-md ">
              <div className="my-7">
                <div className="grid gap-7">
                  <div className="flex flex-col justify-center text-2xl items-center gap-3">
                    <span className="text-2xl">
                      Overall,how would you rate experince on our website?
                    </span>
                    <ul className="flex gap-2 text-3xl items-center text-center">
                      <li
                        className="cursor-pointer "
                        onClick={() => setRating(1)}
                      >
                        😥
                      </li>
                      <li
                        className="cursor-pointer "
                        onClick={() => setRating(2)}
                      >
                        ☹️
                      </li>
                      <li
                        className="cursor-pointer "
                        onClick={() => setRating(3)}
                      >
                        😐
                      </li>
                      <li
                        className="cursor-pointer "
                        onClick={() => setRating(4)}
                      >
                        😀
                      </li>
                      <li
                        className="cursor-pointer "
                        onClick={() => setRating(5)}
                      >
                        🤩
                      </li>
                    </ul>
                    <span className="border rounded-[50%] p-1 text-xl">
                      {Emoji(rating)}
                    </span>
                  </div>
                  <div className="flex flex-col justify-center text-2xl items-center gap-4">
                    {" "}
                    <span className="text-2xl">
                      What is primary reason for your rating?
                    </span>
                    <Textarea
                      // value={content}
                      className="min-w-[400px]"
                      placeholder="Add primary reason for your rating *"
                      onChange={(e) => setReview(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex justify-center">
                  <Button onClick={addFeedback} type="submit" className="mt-10">
                    Submit
                  </Button>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FeedbackForm;
