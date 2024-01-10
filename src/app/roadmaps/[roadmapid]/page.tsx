// import { Table } from "@/components/shadcn/table";
import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";

function page() {
  return (
    <div className="px-5 py-5">
       <h1>Roadmaps</h1>
      <Table  className="py-5">
        {/* <TableCaption className="py-5 px-5">A list of your recent invoices.</TableCaption> */}
        <TableHeader className="from-neutral-700">
          <TableRow>
            <TableHead >Career </TableHead>
            <TableHead>Start</TableHead>
            <TableHead>Time Taken⌛</TableHead>
            <TableHead className="text-right">Stars⭐</TableHead>
            <TableHead className="text-right ">Name🧑‍💻</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow className="cursor-pointer ">
            <TableCell className="font-medium">Web Devlopment</TableCell>
            <TableCell>kotlin</TableCell>
            <TableCell>243 Day</TableCell>
            <TableCell className="text-right">3</TableCell>
            <TableCell className="text-right">EduSync</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

export default page;
