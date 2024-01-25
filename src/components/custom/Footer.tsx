import Link from "next/link";
import React from "react";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import GitHubIcon from "@mui/icons-material/GitHub";

const Footer = () => {
  return (
    <div className="p-5 bg-slate-900 grid gap-5 text-white rounded-t-md">
      <div className="flex flex-row justify-center  items-center ">
        <ul className="grid w-full md:w-fit text-center  md:flex md:gap-4 text-md  font-bold">
          <li className="border-b p-1">
            <Link href={""}>Roadmap</Link>
          </li>
          <li className="border-b p-1">
            <Link href={""}>About</Link>
          </li>
          <li className="border-b p-1">
            <Link href={""}>Contact</Link>
          </li>
          <li className="border-b p-1">
            <Link href={""}>FeedBack</Link>
          </li>
          <li className="border-b p-1">
            <Link href={""}>Tranding</Link>
          </li>
        </ul>
      </div>
      <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="flex flex-col gap-5">
          <img src="/logo.svg" alt="logo" width={120} />
          <p>
            Community created roadmaps, articles, resources and journeys to help
            you choose your path and grow in your career.
          </p>
          <ul className="flex gap-4">
            <li>
              <Link href={""}>
                <LinkedInIcon />
              </Link>
            </li>
            <li>
              <Link href={""}>
                <InstagramIcon />
              </Link>
            </li>
            <li>
              <Link href={""}>
                <GitHubIcon />
              </Link>
            </li>
            <li>
              <Link href={""}>
                <TwitterIcon />
              </Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          {/* <img src="/logo.svg" alt="logo" width={120} /> */}
          <h2 className="font-bold text-[18px] text-pink-900 p-0">Guide bot</h2>
          <p className="">
            GuideBot, powered by AI and ChatGPT, helps students with industrial
            exposure queries. It learns from Relation, and provides tailored
            information.
          </p>

          <Link className="text-blue-700 " href={"/guideBot"}>
            Use Now
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="font-bold text-[18px] text-pink-900 p-0">
            Job Recommender
          </h2>
          <p>
            Our algorithm analyzes skills to suggest tailored job options,
            ensuring personalized career Suggestion.Unlock potential career
            paths with precision and guidance.
          </p>
          <div className="">
            <Link className="text-blue-700 " href="/job-recommender">
              Use Now
            </Link>
            {/* <ul className="flex gap-2 text-blue-700 ">
              <Link href={""}>Terms</Link>
              <Link href={""}>Privacy</Link>
            </ul> */}
          </div>
        </div>
      </div>
      <div className="grid border-t pt-1 md:flex justify-between w-full ">
        <span>
          Copyright © {new Date().getFullYear()} - All rights reserved by Team
          EduSync
        </span>
        <div className="flex flex-center justify-center">
          <div className="  rounded-3xl px-3 py-1 hover:bg-black ">
            Contact :{" "}
            <a href="mailto:hello@montu.bio" className="cursor-pointer">
              hello@montu.bio
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
