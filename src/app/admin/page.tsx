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

const page = () => {
  return (
    <div className='flex className="grid grid-cols-2 px-4 gap-4"'>
      <div className="w-full h-40"></div>
      <div className="border bg-black w-full ">
        <Table>
          {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Sr.No</TableHead>
              <TableHead >Name</TableHead>
              <TableHead>Submiter</TableHead>
              <TableHead>Submited At</TableHead>
              <TableHead>Blocks</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">INV001</TableCell>
              <TableCell>Python</TableCell>
              <TableCell>Edusync</TableCell>
              <TableCell >02/12/2003</TableCell>
              <TableCell >3</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default page;
