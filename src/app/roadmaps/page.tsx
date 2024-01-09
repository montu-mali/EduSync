import Link from "next/link";
import React from "react";

function Page() {
  return (
    <div className="grid ">
      <h1 className=" text-3xl px-4 gap-4 py-5">Language</h1>
      <div className="grid grid-cols-4 px-4 gap-4">
        {[...Array(50)].map((e, i) => (
          <Box key={i} montu={i} />
        ))}
      </div>
    </div>
  );
}

export default Page;

function Box(props: { montu: number }) {
  return (
    <Link
      href={"/roadmaps/webdev"}
      className="p-5 py-5 border flex justify-center items-center rounded-sm border-r-2 "
    >
      <h2 className="text-xl">Android Roadmap {props.montu}</h2>
      <h3 className="flex justify-center p-3 py-3"> 3 Roadmap</h3>
    </Link>
  );
}
