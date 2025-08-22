import React from "react";
// Hero.js
export default function Hero() {
    return (
      <section
        id="hero"
        className="px-10 w-full flex gap-12 flex-col lg:flex-row 
                   justify-center items-center align-center mt-40 
                   mb-16 lg:mt-10 max-w-5xl mx-auto lg:gap-0 h-[80vh]">
        <div className="flex-1 flex flex-col justify-center items-center gap-5">
          <div>
            <h4 className="text-center text-xl font-bold">
                Hi and welcome to
            </h4>
            <h2 className="text-center text-slate-800 text-5xl font-bold">
              My Portfolio Website
            </h2>
          </div>
          <p className="text-center">
            I am Full Stack Developer with more than 4 years of Experience
          </p>
        </div>
        <div className="flex-1">
          <img src=
  "https://img.favpng.com/21/16/0/hijab-animated-woman-with-hijab-and-glasses-SmxYadjt_t.jpg"
               alt="Hello.svg"
               className="w-xs h-77 rounded-full  bg-cover"/>
        </div>
      </section>
    );
  }