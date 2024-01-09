import Link from "next/link";
import React from "react";

function Page() {
  return <div className="grid ">
    <h1 className=" text-3xl px-4 gap-4 py-5" >Language</h1>
    <div className="grid grid-cols-4 px-4 gap-4">
      
        {[...Array(50)].map((e, i) => (
          <Box montu={i} />
        ))}
    </div>
    
  </div>;
}

export default Page;

function Box(props:{montu:number}) {
  return (
    <div className="p-5 py-10 border flex justify-center items-center rounded-sm">
      <h2 className="text-xl">Android Roadmap {props.montu}</h2>
    </div>
  );
}
