import React from "react";
import { useState } from "react";
import SkillsCard from "./SkillsCard";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJsSquare,
  FaNodeJs,
  FaServer,
} from "react-icons/fa";
import { SiPostman, SiNextdotjs  } from "react-icons/si";

// Skills.js
export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");
  const frontend = [
    {
      id: 1,
      title: "HTML5",
      icon: <FaHtml5 className="text-orange-500 text-5xl rounded-full" />,
    },
    {
      id: 2,
      title: "CSS3",
      icon: <FaCss3Alt className="text-blue-500 text-5xl rounded-full" />,
    },
    {
      id: 3,
      title: "JavaScript",
      icon: <FaJsSquare className="text-yellow-400 text-5xl rounded-full" />,
    },
    {
      id: 4,
      title: "React",
      icon: <FaReact className="text-cyan-400 text-5xl animate-spin-slow rounded-full" />,
    },
    {
        id:4,
        title: "Next Js",
        icon: <SiNextdotjs className="text-black text-5xl rounded-full" />
    }
  ];
  const backend = [
    {
      id: 1,
      title: "NodeJS",
      icon: 
<FaNodeJs className="text-green-600 text-5xl" />,
    },
    {
      id: 2,
      title: "ExpressJS",
      icon: <FaServer className="text-gray-700 text-5xl" />,
    },
    {
      id: 3,
      title: "REST API",
      icon: <SiPostman className="text-orange-500 text-5xl" />,
    },
  ];
  return (
    <div
      //  className="max-w-md mx-auto mt-10"
      className="px-10 w-full my-40 max-w-5xl mx-auto"
      id="skills"
    >
      <h2 className="text-center text-6xl text-stone-500 font-bold">
        My Skills
      </h2>
      {/* Tab Buttons */}
      <div className="flex justify-center border-b border-gray-300 pt-5">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 text-lg font-medium ${
            activeTab === "all"
              ? "border-slate-500  bg-slate-800 rounded-md px-5 lg:px-5 py-2 my-5 text-white"
              : "text-gray-600 hover:text-stone-500 rounded-md"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setActiveTab("frontend")}
          className={`px-4 py-2 text-lg font-medium ${
            activeTab === "frontend"
              ? "border-slate-500 rounded-md bg-slate-800 px-2 lg:px-5 py-2  my-5 text-white"
              : "text-gray-600 hover:text-stone-500 rounded-md"
          }`}
        >
          FrontEnd
        </button>
        <button
          onClick={() => setActiveTab("backend")}
          className={`px-4 py-2 text-lg font-medium ${
            activeTab === "backend"
              ? "border-slate-500 rounded-md bg-slate-800 px-2 lg:px-5 py-2  my-5 text-white"
              : "text-gray-600 hover:text-stone-500 rounded-md"
          }`}
        >
          BackEnd
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-4  border-stone-500  bg-slate-300">
        {activeTab === "all" && (
          <SkillsCard id="all" skills={[...frontend, ...backend]} />
        )}
        {activeTab === "frontend" && <SkillsCard id="frontend" skills={frontend} />}
        {activeTab === "backend" && <SkillsCard id="backend" skills={backend} />}
      </div>
    </div>
  );
}
