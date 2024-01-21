import React, { useEffect, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> main
import axios from "axios";
import { toast } from "../shadcn/use-toast";
import Loader from "./loader";

const Analysis = () => {
  const [analysis, setAnalysis] = useState<any>();
  const [loading, setLoading] = useState(true);

  const fetchAnalysisData = () => {
    setLoading(true);
<<<<<<< HEAD
=======
import { Data } from "../../interfaces/api-responses";
import axios from "axios";
import { toast } from "../shadcn/use-toast";

const Analysis = () => {
  const [analysis, setAnalysis] = useState<Data>();

  const fetchAnalysisData = () => {
>>>>>>> main
=======
>>>>>>> main
    axios
      .get(`/api/admin/stats`)
      .then((res) => {
        setAnalysis(res.data.data);
      })
      .catch(() => {
        toast({
          description: "Something went wrong while fetching data!",
          variant: "destructive",
        });
      })
<<<<<<< HEAD
<<<<<<< HEAD
      .finally(() => setLoading(false));
=======
      .finally(() => {});
>>>>>>> main
=======
      .finally(() => setLoading(false));
>>>>>>> main
  };

  useEffect(fetchAnalysisData, []);

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> main
  // if (!analysis) {
  //   return null;
  // }
  if (loading)
    return (
      <div className="flex justify-center items-center  w-full">
        <Loader />
      </div>
    );
<<<<<<< HEAD
=======
  if (!analysis) {
    return null;
  }
>>>>>>> main
=======
>>>>>>> main

  return (
    <div className="h-fit">
      <h2 className="mb-10 text-2xl text-center">Analysis</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="border grid gap-2  rounded-md p-10 text-center">
          <h3 className=" text-4xl">{analysis.userCount}</h3>
          <h2 className=" ">Total Register</h2>
        </div>
        <div className="border grid gap-2  rounded-md p-10 text-center">
          <h3 className=" text-4xl">{analysis.totalRoadmaps}</h3>
          <h2 className=" ">Total Roadmap</h2>
        </div>
        <div className="border grid gap-2  rounded-md p-10 text-center">
          <h3 className=" text-4xl">{analysis.totalRoadmapBlocks}</h3>
          <h2 className=" ">Total Blocks</h2>
        </div>
        <div className="border grid gap-2  rounded-md p-10 text-center">
          <h3 className=" text-4xl">{analysis.totalApprovedRoadmaps}</h3>
          <h2 className="">Approved Roadmaps</h2>
        </div>
        <div className="border grid gap-2  rounded-md p-10 text-center">
          <h3 className=" text-4xl">{analysis.totalRejectedRoadmaps}</h3>
          <h2 className="">Rejected Roadmaps</h2>
        </div>
        <div className="border grid gap-2  rounded-md p-10 text-center">
          <h3 className=" text-4xl">{analysis.totalPendingRoadmaps}</h3>
          <h2 className=" ">Pending Roadmaps</h2>
        </div>
      </div>
    </div>
  );
};

export default Analysis;
