import ExperienceCards from "../Conponents/ExperienceCards";
import { experienceData } from "../Mockdata/experienceData";


const About = ()=>{
   return(
     <div>
        <div>
           <div className="grid md:grid-cols-2 gap-10 m-6 items-center">
                <div>
                    <h1 className="text-3xl font-bold">About Me</h1>

                    <p className="text-gray-700 mt-4">
                        Frontend Engineer with 3+ years of experience building scalable, high-performance
                        web applications using React and TypeScript. I focus on performance optimization,
                        clean architecture, and delivering product-quality UI.
                    </p>

                    {/* Highlights */}
                    <div className="mt-6 space-y-2">
                        <p>⚡ 3+ Years Industry Experience</p>
                        <p>🚀 React & TypeScript Specialist</p>
                        <p>📈 Performance Optimization</p>
                        <p>🎯 Product-Based Mindset</p>
                    </div>
                </div>

                <div className="flex justify-center">
                    <img
                        src="https://picsum.photos/400"
                        className="rounded-3xl shadow-xl"
                        alt="profile"
                    />
                </div>
            </div>
            <div className="">
                <h1 className="mx-5 text-2xl font-bold"><strong>Professional Experience</strong></h1>
                <div className="mx-10">
                    {
                    experienceData.map(card =>{
                        return(<ExperienceCards card={card} />)
                    })
                }
                </div>
            </div>
        </div>
     </div>
   )
}

export default About;