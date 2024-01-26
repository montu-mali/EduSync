"use client";

// import { Table } from "@/components/shadcn/table";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";
import { useParams, useRouter } from "next/navigation";
import { useToast } from "@/components/shadcn/use-toast";
import { RoadmapData } from "@/interfaces/api-responses";
import axios from "axios";
import Loader from "@/components/custom/loader";
import { formatDistanceToNow } from "date-fns";

function CategoryPage() {
  const qs = useParams();
  const [roadmaps, setRoadmaps] = useState<RoadmapData[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { push } = useRouter();

  const fetchRoadmaps = () => {
    if (!qs?.category) return;
    setLoading(true);
    axios
      .get(`/api/roadmap?category=${qs.category}`)
      .then((res) => {
        setRoadmaps(res.data.data);
      })
      .catch(() => {
        setRoadmaps([]);
        toast({
          description: "Something went wrong while fetching data!",
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  };

  useEffect(fetchRoadmaps, [qs?.category]);

  return (
    <div className="min-h-[90vh] flex">
      {loading ? (
        <div className="flex justify-center items-center h-[650px] w-full">
          <Loader />
        </div>
      ) : (
        <div className="w-full h-full">
          <div className="px-5 md:px-10 lg:px-40 py-5">
            <h1 className="text-xl">
              <span className="capitalize">
                {decodeURIComponent((qs?.category as string) || "")}
              </span>{" "}
              Roadmaps
            </h1>
            <div className="hidden md:block">
              <Table className="  py-5 mt-6 border rounded-md p-4 ">
                <TableCaption className="py-5 px-5">
                  A list of all the roadmaps in the {qs?.category} category
                </TableCaption>
                <TableHeader className="from-neutral-700 hover:bg-none">
                  <TableRow className="">
                    <TableHead>Career </TableHead>
                    <TableHead>Start</TableHead>
                    <TableHead>Submit🕰️</TableHead>
                    {/* <TableHead className="text-right">Stars⭐</TableHead> */}
                    <TableHead className="text-right ">Name🧑‍💻</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="py-10">
                  {roadmaps?.map((roadmap) => (
                    <TableRow
                      key={roadmap.slug}
                      className="cursor-pointer py-10 "
                      onClick={() =>
                        push(`/roadmaps/${qs?.category}/${roadmap.slug}`)
                      }
                    >
                      <TableCell className="font-medium">
                        {roadmap.name}
                      </TableCell>
                      <TableCell>{roadmap.category}</TableCell>
                      <TableCell>
                        {" "}
                        {formatDistanceToNow(roadmap.createdAt, {
                          addSuffix: true,
                        })}
                      </TableCell>
                      {/* <TableCell className="text-right">3</TableCell> */}
                      <TableCell className="text-right">
                        {roadmap.userName === "montu-mali"
                          ? "EduSync"
                          : roadmap.userName}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className=" flex flex-col gap-2 w-full mt-5 rounded-md md:hidden">
              {roadmaps?.map((roadmap) => (
                <div
                  key={roadmap.id}
                  className="border cursor-pointer rounded-md p-2 justify-between flex flex-wrap gap-1 "
                  onClick={() =>
                    push(`/roadmaps/${qs?.category}/${roadmap.slug}`)
                  }
                >
                  <span className="min-w-[40%] ">
                    <b>Career :</b>
                    <i>{roadmap.name}</i>
                  </span>
                  <span className="min-w-[40%] ">
                    <b>Start :</b>
                    <i>{roadmap.category}</i>
                  </span>
                  <span className="min-w-[40%] ">
                    <b>Submit🕰️:</b>
                    <i>
                      {" "}
                      {formatDistanceToNow(roadmap.createdAt, {
                        addSuffix: true,
                      })}
                    </i>
                  </span>
                  <span className="min-w-[40%] ">
                    <b>Stars⭐ :</b>
                    <i>3</i>
                  </span>
                  <span className="min-w-[40%] ">
                    <b>Name🧑‍💻 :</b>
                    <i>{roadmap.userName}</i>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CategoryPage;
