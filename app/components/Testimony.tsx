"use client"

import React, { useEffect } from "react";

export default function Testimony() {
  useEffect(() => {
    const handleClick = () => {
      const url = "https://www.roohvodka.com";
      window.open(url, "_blank");
    };

    const testimonyDiv = document.getElementById("testimony");
    if (testimonyDiv) {
      testimonyDiv.addEventListener("click", handleClick);
    }

    return () => {
      if (testimonyDiv) {
        testimonyDiv.removeEventListener("click", handleClick);
      }
    };
  }, []);

  return (
    <section className="bg-white">
      <div
        id="testimony"
        className="mx-auto w-full lg:max-w-[55%] py-16 md:py-24 lg:py-32 testimony min-h-[60vh]"
        style={{ cursor: "pointer" }}
      >
        <h2 className="items-center text-center text-3xl font-bold md:text-5xl mb-10">
          Our Most Recent work
        </h2>
        <h3 className="items-center text-center  font-bold mb-10">
          Click here to check it out
        </h3>
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-20 lg:grid-cols-2 px-5">
          <img
            src="/roohfrontpage.png"
            alt=""
            className="lg:inline-block h-full w-full max-w-[640px] object-cover order-2 lg:order-1 hidden shadow-orange-500 shadow-2xl"
          />
          <img
            src="/roohmobile2.png"
            alt=""
            className="inline-block h-full w-full max-w-[640px] object-cover order-1 lg:order-1 lg:hidden shadow-orange-500 shadow-2xl"
          />
          <div className="order-1 lg:order-2">
            <h3
              className="mb-4 inline-block  font-bold text-3xl md:text-3xl">
                Rooh Vodka
              </h3>
            <p className="mb-6 text-justify text-[#636262] md:mb-10 lg:mb-12">
            &apos;Sholden Solutions really made it simple to get my new website up
              and running. Samuel really helped get my ideas on to the screen
              and really helped with the initial launch of my Vodka brand
              bring the colours and designs to life.
              <br />
              <br />
              After a number of calls and hours spent together we were able to
              bring my vision to life, and I am very happy with the finished
              product&apos;
            </p>
            <div className="flex items-center pb-24 lg:pb-0 ">
              <img
                className="object-cover w-16 h-16 rounded-full"
                src="/leeJ.jpg"
                alt=""
              />
              <div className="pl-4">
                <p className="text-xl ">Lee Jagota</p>
                <p className="text-purple-600 dark:text-purple-400">
                  Founder Rooh Vodka
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
