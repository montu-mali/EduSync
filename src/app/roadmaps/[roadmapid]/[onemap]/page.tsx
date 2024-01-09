import { CircleDot } from "lucide-react";
import React from "react";

const page = () => {
  return (
    <div className="py-10 px-5 max-w-[800px]  m-auto text-center text-4xl">
      <div className="mb-16">
        <h1>React Developer</h1>
      </div>
      <div className="border-l-8   h-[400px] mt-8 relative">
      <CircleDot className="absolute left-[-20px] top-[-17px] text-muted " size={32} strokeWidth={4} />
      </div>
      <div className="border-l-8   h-[400px] relative">
      <CircleDot className="absolute left-[-20px] top-[-17px] text-muted " size={32} strokeWidth={4} />
      </div>
    </div>
  );
};

export default page;
