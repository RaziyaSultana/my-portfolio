import React from "react";

// About.js
export default function About() {
    return (
        <section
            id="about"
            className="px-10 w-full flex flex-col lg:flex-row py-20 
                       align-center bg-stone-800 max-w-5xl mx-auto">
            <div className="flex-1">
                <img src=
"https://u7.uidownload.com/vector/544/609/vector-isometric-teamwork-illustration-svg-eps.jpg"                    alt="About"
                    className="w-full h-full bg-cover"/>
            </div>
            <div className="flex-1 flex flex-col justify-center
                            items-center gap-5 px-6">
                <div>
                    <h2 className="text-center text-slate-50 
                                   text-5xl font-bold">
                        About Me :
                    </h2>
                </div>
                <p className="text-slate-300">
                    I’m a Web Developer with a passion for crafting intuitive, high-performance web apps. Skilled in React.js, JavaScript, and modern UI/UX practices, I love turning complex problems into elegant digital solutions.
                </p>
                <p className="text-slate-300">
                    From debugging my first console.log to building full-stack applications, my journey has been driven by curiosity and creativity. I thrive at the intersection of design and development, creating products that are both beautiful and functional.Beyond coding, I enjoy learning new tools, mentoring peers, and solving tricky frontend challenges. Whether it’s optimizing Core Web Vitals or designing reusable components, I aim to ship work that matters.
                </p>
            </div>
        </section>
    );
}