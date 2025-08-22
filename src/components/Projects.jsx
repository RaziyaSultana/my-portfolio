import React from "react";

// Projects.js
export default function Projects() {
    const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "A personal portfolio built with React and Tailwind CSS.",
    image: "https://img.freepik.com/free-photo/top-view-fried-fish-pan-with-lemon-parsley-spices-bowl-wooden-spoons-fork-knife-notebook-grey-background_140725-144781.jpg",
    demoLink: "https://food-recipe-ten-amber.vercel.app/",
    githubLink: "https://github.com/RaziyaSultana/FoodRecipe",
  },
];
  return (
    <section
      id="projects"
      className="my-20 w-full flex flex-col gap-5 align-center max-w-5xl mx-auto"
    >
      <h2 className="text-5xl text-stone-500 font-bold text-center">
        My Projects
      </h2>
      {projects.map((project) => (
      <div
        className="p-10 bg-slate-200 flex flex-col justify-center items-center
                            gap-5 lg:flex-row max-w-5xl mx-auto shadow transition 
                            hover:shadow-xl hover:scale-[102%] w-full"
        key={project.id}
      >
        <div className="w-80 rounded">

            <img
              src={project.image}
              alt="Project 1"
              className="w-full h-full 
                                        bg-cover rounded"
            />
        </div>
        <div className="flex flex-col align-center mx-auto gap-4 justify-center flex-1">
          <h2 className="font-bold text-3xl text-center">

              {project.title}
          </h2>
          <p>
            {project.description}
          </p>
        </div>
         <div className="mt-4 flex gap-3">
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
              >
                Live Demo
              </a>
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-gray-800 text-white rounded-md text-sm hover:bg-gray-900"
              >
                GitHub
              </a>
            </div>
      </div>))}
    </section>
  );
}
