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
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import { toast } from "../shadcn/use-toast";
import Forum from "../../app/forum/page";

const AddForumData = () => {
  const [title, setTitle] = useState("");
  const [describe, setDescribe] = useState("");

  const { user } = useUser();

  const addForum = () => {
    if (!title || !describe) {
      toast({ title: "Please fill all Field!", variant: "destructive" });
    } else {
      axios
        .post("api/forum", {
          title: title,
          describe: describe,
        })
        .then((req) => {
          toast({
            title: "Contact Successfully ✅",
            variant: "default",
          });
          setTitle("");
          setDescribe("");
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
      <div className="flex border p-2 item-center justify-between">
        <h2 className="text-xl flex item-center font-bold">Forum</h2>
        <Dialog>
          <DialogTrigger>
            <Button size={"sm"} className=" flex justify-center text-center ">
              Add Forum
            </Button>{" "}
          </DialogTrigger>
          <DialogContent>
            <DialogHeader className="grid justify-center">
              <DialogTitle className="text-2xl mb-5">
                {" "}
                <h1 className="text-2xl text-center">Forum</h1>
              </DialogTitle>
              <DialogDescription className=" px-5 rounded-md ">
                <div className="my-7">
                  <div className="grid gap-7 ">
                    {" "}
                    <Input
                      type="name"
                      value={title}
                      className="min-w-[400px] w-[450px]"
                      placeholder="Enter the Title *"
                      onChange={(e) => setTitle(e.target.value)}
                    />
                    <Textarea
                      required
                      value={describe}
                      className="min-w-[400px]"
                      placeholder="Enter Concern *"
                      onChange={(e) => setDescribe(e.target.value)}
                    />
                  </div>
                  <div className="flex justify-center">
                    <Button onClick={addForum} type="submit" className="mt-10">
                      Submit
                    </Button>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>{" "}
    </div>
  );
};

export default AddForumData;
