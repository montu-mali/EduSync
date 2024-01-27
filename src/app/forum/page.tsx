"use client";
import Loader from "@/components/custom/loader";
import { Button } from "@/components/shadcn/button";
import { toast } from "@/components/shadcn/use-toast";
import { Forum } from "@/interfaces/api-responses";
import axios from "axios";
import { Link } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const Forum = () => {
  const [forum, setForum] = useState<Forum[]>();
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const forumData = () => {
    setLoading(true);
    axios
      .get("/api/forum")
      .then((req) => {
        setForum(req.data.data);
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
  useEffect(forumData, []);

  console.log(forum);

  return (
    <div className="min-h-[90vh] flex">
      <div className="px-5 md:px-[5%] mt-5 lg:px-[15%] flex flex-col gap-20 my-5">
        <div className="border ">
          <div className="border-b p-4 text-xl text-center">Coders Forum</div>
          <div className="flex flex-col gap-3 p-4 text-center ">
            <h1 className="text-2xl font-bold">What are we??</h1>
            <p className="">
              We provide a platform to all the coders to ask and answer and
              discuss the coding related question to improve their and other
              knowledge! So login now to start the discussion!!
            </p>
          </div>
        </div>
        <div className="border-t py-10">
          <h1 className="text-3xl font-bold text-center">Lets Discuss </h1>
          {loading ? (
            <div className="flex justify-center items-center h-[500px] w-full">
              <Loader />
            </div>
          ) : (
            <div className="grid  grid-cols-3 gap-4 mt-10">
              {forum?.map((e) => (
                <div
                  key={e.id}
                  className="flex flex-col justify-between gap-4 border p-4 rounded-[6px]"
                >
                  <h1 className="text-2xl ">{e.title}</h1>
                  <p className="">{e.describe}</p>
                  <div
                    onClick={() => router.push(`/forum/${e.id}}`)}
                    className="grid just items-end"
                  >
                    <Button size={"sm"} className="rounded-md w-fit mb-10">
                      Ask Questions
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Forum;
