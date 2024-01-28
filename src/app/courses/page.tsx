import React from "react";
import Data from "../../components/api/Course Data";
import { Button } from "@/components/shadcn/button";
import { useRouter } from "next/navigation";
import Link from "next/link";

const TopJobs = () => {
  return (
    <div className="min-h-[90vh] flex">
      <div className="px-5 md:px-[5%] lg:px-[15%] flex flex-col gap-20 my-5">
        <div className="flex justify-center w-full">
          <h1 className="text-xl">Top-Courses Offered By Top Companes</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Data.map((e) => (
            <div
              key={e.title}
              className="border  rounded-[5px] flex flex-col gap-2 justify-between p-4"
            >
              <h1 className="text-xl font-bold">{e.title}</h1>
              <span className="">
                Company: <i>{e.companyName}</i>
              </span>
              <p>{e.description}</p>
              <Button className="w-fit rounded-[5px]">
                <Link href={e.url}> Learn</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopJobs;
