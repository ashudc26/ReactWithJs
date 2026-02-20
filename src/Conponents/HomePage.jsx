// import React from "react";

// const HomePage =()=>{
//   return(
//           <>
//               <div className=" flex w-full h-[calc(100vh_-_5rem)] bg-[#FCCCC7]">
//                   <div className="flex justify-center flex-col w-1/2 mx-5 my-6">
//                       <h1><strong>Hey,There</strong></h1>
//                       <h1 className="font-semibold text-3xl"><strong>My name is Ashok kumar</strong><span>...</span></h1>
//                       <p className="text-4xl font-bold">Frontend Developer</p>
//                       <p className="text-m font-semibold">Front-End Developer with 3 years and 1 month of professional experience </p>
                  
//                       <span>Always available for new opportunity</span>
//                       <a href="" className="rounded-md py-1 px-2 bg-red-500 hover:bg-red-700 self-start font-semibold">Download CV</a></div>
                    
//                   <div className="flex justify-center items-center w-1/2 mx-5 my-6">
//                     <img src="https://picsum.photos/id/237/200/300" alt="ashok" className="border-4 rounded-2xl"/>
//                   </div>
//               </div>
//               <div>
//                 <h1 className="text-center my-3 text-2xl"><strong>I can help you with</strong></h1>
//                 <div className="flex flex-wrap justify-around items-center mb-5">
//                     <div className=" shadow-lg p-4">Web design</div>
//                     <div className=" shadow-lg p-4">Mobile Applications</div>
//                     <div className=" shadow-lg p-4">Responcive websites</div>
//                     <div className=" shadow-lg p-4">Technical support</div>
//                 </div>
//               </div>
//           </>
    
//   )
// }

// export default HomePage

import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";

const HomePage = () => {
        const skills = [
                          "React.js",
                          "TypeScript",
                          "JavaScript",
                          "Redux",
                          "Tailwind",
                          "Performance Optimization",
                          "Testing",
                          "REST APIs",
                        ];
  return (
    <>
      <div className="flex flex-col md:flex-row w-full min-h-screen bg-gradient-to-r from-[#fff1ef] to-[#ffe4df]">

        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center flex-col w-full md:w-1/2 px-6 py-10"
        >
          <h1 className="text-xl font-medium">Hello <span className="text-5xl font-bold">👋</span></h1>

          <h1 className="font-bold text-5xl mt-2">
            I'm <span className="text-red-600">Ashok Kumar</span>
          </h1>

          {/* Typing animation */}
          <div className="text-2xl font-semibold mt-3 text-gray-800">
            <ReactTyped
              strings={[
                "React Frontend Engineer",
                "TypeScript Developer",
                "UI Performance Specialist",
                "Scalable Web App Builder",
              ]}
              typeSpeed={50}
              backSpeed={30}
              loop
            />
          </div>

          <p className="text-lg mt-5 text-gray-700 max-w-xl leading-relaxed">
            Frontend Developer with 3+ years of experience building scalable,
            high-performance web applications. I specialize in React,
            TypeScript, performance optimization, and clean, reusable UI
            architecture. Passionate about building product-quality interfaces.
          </p>

          <span className="mt-4 text-green-600 font-semibold">
            🚀 Open to Product-Based Opportunities
          </span>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <a
              href="/Ashok_Kumar_Ch_Frontend_Developer_Resume_Final.pdf"
              download
              className="px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition shadow-lg"
            >
              Download Resume
            </a>

            <a
              href="https://linkedin.com/in/ashok-kumar-ch"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-red-600 text-red-600 rounded-xl hover:bg-red-50 transition"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* RIGHT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center items-center w-full md:w-1/2 p-6"
        >
          <div className="relative">
            <img
              src="https://picsum.photos/id/237/350/450"
              alt="ashok"
              className="rounded-3xl border-4 border-white shadow-2xl"
            />

            {/* Floating glow effect */}
            <div className="absolute -z-10 top-5 left-5 w-full h-full bg-red-500 rounded-3xl blur-2xl opacity-40"></div>
          </div>
        </motion.div>
      </div>

      {/* SERVICES */}
      <div className="py-20 bg-white">
        <h1 className="text-center text-4xl font-bold mb-4">
          How I Can Help Your Product
        </h1>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          I build scalable, high-performance frontend applications with a strong
          focus on user experience, performance, and clean architecture. My goal is
          to deliver fast, reliable, and production-ready web solutions.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">

          {[
            {
              title: "Scalable React Applications",
              desc: "Design and develop modular, reusable React architectures that support large-scale applications and fast development.",
              icon: "⚡",
            },
            {
              title: "Performance Optimization",
              desc: "Improve loading speed using code splitting, lazy loading, memoization, and bundle optimization techniques.",
              icon: "🚀",
            },
            {
              title: "Responsive & Mobile-First UI",
              desc: "Create fully responsive and mobile-first designs that deliver seamless experiences across all devices.",
              icon: "📱",
            },
            {
              title: "API Integration",
              desc: "Integrate REST APIs with proper error handling, loading states, and scalable data management.",
              icon: "🔧",
            },
            {
              title: "State Management",
              desc: "Implement efficient state management using Context API, Redux, or modern patterns for complex apps.",
              icon: "🧠",
            },
            {
              title: "UI/UX Collaboration",
              desc: "Work closely with designers to transform Figma designs into pixel-perfect, accessible interfaces.",
              icon: "🎨",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-2xl shadow-lg bg-gradient-to-br from-orange-500 to-yellow-20 hover:shadow-2xl cursor-pointer"
            >
              <div className="text-3xl mb-4">{service.icon}</div>
              <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
              <p className="text-gray-600">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="py-20 bg-white">
        <h1 className="text-center text-4xl font-bold mb-10">Tech Stack</h1>

        <div className="flex flex-wrap justify-center gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className="px-6 py-3 bg-red-50 text-red-600 rounded-full font-medium shadow"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>;
    </>
  );
};

export default HomePage;