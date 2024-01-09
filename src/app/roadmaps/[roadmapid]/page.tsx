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
    <div>
      <Table>
        <TableCaption className="py-5 px-5">A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="">Career</TableHead>
            <TableHead>Start</TableHead>
            <TableHead>Time Taken</TableHead>
            <TableHead className="text-right">Stars</TableHead>
            <TableHead className="text-right ">Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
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
