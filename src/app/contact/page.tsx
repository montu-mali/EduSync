"use client";
import ContactForm from "@/components/custom/ContactForm";
import React from "react";

const Contact = () => {
  return (
    <div className="min-h-[90vh] grid ">
      <div className="w-full mb-10  relative grid items-center px-4 gap-5  justify-center  md:flex ">
        <div className="imgs relative px-10 w-[100%]   item-center flex justify-center  md:w-[40%]">
          <img
            src="/contact.svg"
            className="select-none pointer-events-none  moveUpDown duration-1000 w-full"
            alt="illustration"
          />
          {/* <img
            src="/pattern.svg"
            className="absolute select-none pointer-events-none  home-pattern top-0 w-full"
            alt="pattern"
          /> */}
        </div>

        <div className="w-full p-2 mb-10 sm:p-2 md:w-[45%]  h-[80%] md:p-5 md:mb-0 grid items-center lg:p-10 ">
          <div>
            {" "}
            <h2 className="text-4xl font-bold text-pink-600 ">CONTACT US</h2>
            <p className="text-wrap mt-5 italic">
              Explore our innovative technical roadmap to witness the future of
              our advancements. From cutting-edge technologies to groundbreaking
              solutions, our journey unfolds with precision. Contact us for an
              in-depth discussion on how we can collaborate to shape the future
              together.
            </p>
            <ContactForm />
          </div>
          {/* <Button className="mt-10">feedback</Button> */}
        </div>
      </div>
    </div>
  );
};

export default Contact;
