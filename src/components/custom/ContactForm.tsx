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

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const { user } = useUser();

  const addContact = () => {
    if (!name || !email || !content) {
      toast({ title: "Please fill all Field!", variant: "destructive" });
    } else {
      axios
        .post("api/contact", {
          name: name,
          email: email,
          content: content,
          userId: user?.id,
          userName: user?.username,
        })
        .then((req) => {
          toast({
            title: "Contact Successfully ✅",
            variant: "default",
          });
          setEmail("");
          setName("");
          setContent("");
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
      {" "}
      <Dialog>
        <DialogTrigger>
          <Button className="mt-10 flex justify-center text-center ">
            CONTACT
          </Button>{" "}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader className="grid justify-center">
            <DialogTitle className="text-2xl mb-5">
              {" "}
              <h1 className="text-2xl">Contact</h1>
            </DialogTitle>
            <DialogDescription className="border px-5 rounded-md ">
              <div className="my-10">
                <div className="grid gap-7 ">
                  {" "}
                  <Input
                    type="name"
                    value={name}
                    className="min-w-[400px] w-[450px]"
                    placeholder="Enter Your Name"
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Input
                    required
                    type="Email"
                    value={email}
                    className="min-w-[400px]"
                    placeholder="Enter Your Email *"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Textarea
                    value={content}
                    className="min-w-[400px]"
                    placeholder="Add Description *"
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>
                <div className="flex justify-center">
                  <Button onClick={addContact} type="submit" className="mt-10">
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

export default ContactForm;
