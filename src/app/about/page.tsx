import { Button } from "@/components/shadcn/button";
import React from "react";

const About = () => {
  return (
    <div className="min-h-[90vh] flex">
      <div className="px-5 md:px-[5%] lg:px-[15%] flex flex-col gap-20 my-5">
        <div className="flex flex-col gap-3 ">
          <h1 className="text-3xl text-center  bold mb-10 text-pink-900 font-bold">
            Welcome to EduSync.
          </h1>
          <h3 className="text-3xl ">Your Career Journey Starts Here!</h3>
          <p className="italic text-justify">
            At EduSYnc we understand that your career is a journey, and we are
            here to guide you every step of the way. Our unique platform
            combines a comprehensive roadmap with a cutting-edge job
            recommendation algorithm to help you navigate the professional
            landscape and find the career path that aligns perfectly with your
            skills and aspirations.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="shadow-emerald-50">
            <img
              src="/about1.png"
              className="border shadow-lg  rounded-xl"
              alt=""
            />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-3xl ">Discover Your Path with Our Roadmap</h3>
            <p className="italic text-justify">
              Embark on a personalized journey with our intuitive roadmap that
              outlines key milestones and steps to reach your career goals.
              Whether you are a recent graduate exploring entry-level
              opportunities or a seasoned professional looking to make a
              strategic move, our roadmap caters to individuals at every stage
              of their careers.
            </p>
          </div>
        </div>
        <div className="flex flex-col-reverse gap-5 md:grid grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className="text-3xl bold">
              Explore, Create and Share Learning Roadmaps in Tech
            </h3>
            <p className="italic text-justify">
              Explore roadmaps on how to break into tech careers using
              self-study. Understand what courses to take, books to read,
              projects to build, how to network, and how much money you need to
              spend to get a job in tech. Then build your own roadmap and crush
              those long-term goals!
            </p>
          </div>
          <div className="shadow-emerald-50">
            <img
              src="/about2.png"
              className="border shadow-lg  rounded-xl"
              alt=""
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="shadow-emerald-50">
            <img
              src="/about2.png"
              className="border shadow-lg  rounded-xl"
              alt=""
            />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-3xl ">
              Explore Roadmaps Made By Self-Learners
            </h3>
            <p className="italic text-justify">
              How do you become a Full-Stack Developer after learning
              JavaScript? How does one start with Python and become a Data
              Scientist? How can you get a job in GOOGLE? Find out here! Get
              access to the unique journeys of self-learners who leveraged the
              internet to get a job of their choice and explore roadmaps curated
              from the internet.The Roadmaps displayed are made by self learners
              according to their understandings and expiriences or the Industry
              expert that are working in industry from lobg time or they have
              been a top employee of their companies.
            </p>
          </div>
        </div>
        <div className="flex flex-col-reverse gap-5 md:grid grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className="text-3xl bold">Smart Job Recommendations</h3>
            <p className="italic text-justify">
              Our job recommendation algorithm is powered by the latest
              advancements in Machine Learning , ensuring that you receive
              highly targeted and relevant job suggestions. Here how it works,
              Our algorithm analyzes your inputs that consist skills you are
              good at, considering your skills, It then matches you with
              positions that align with your unique qualifications and then it
              shows the options of Job Profiles that are highly suitable for
              you.
            </p>
          </div>
          <div className="shadow-emerald-50">
            <img
              src="/about2.png"
              className="border shadow-lg  rounded-xl"
              alt=""
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="shadow-emerald-50">
            <img
              src="/about2.png"
              className="border shadow-lg  rounded-xl"
              alt=""
            />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-3xl">Your Success Story Begins Today</h3>
            <p className="italic text-justify">
              Join EduSync and embark on a journey towards a fulfilling and
              successful career. Take advantage of our roadmap and job
              recommendation algorithm to make informed decisions and achieve
              your professional aspirations. Your success story is just a click
              away!
            </p>
          </div>
        </div>
        <div className="flex justify-end">
          <Button className="">Get Started</Button>
        </div>
      </div>
    </div>
  );
};

export default About;
