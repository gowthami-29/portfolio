import React from "react";
import { aboutInfo, assets } from "../assets/assets";
import {motion} from 'framer-motion'
const About=()=>{
    return(
      <motion.div initial={{opacity:0,y:50}}
       whileInView={{opacity:1,y:0}}
       transition={{duration:0.6,ease:'easeInOut'}}
       viewport={{once:true}} 
       id='about'
       className="py-20 bg-dark-200 ">
        <div className="container mx-0 px-6">
            {/*heading*/}
            <h2 className="text-center text-3xl font-bold mb-4 ">About <span className="text-purple ">Me</span></h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">Get to know about my background and passion</p>
            {/*image + journey*/}
            <div className="flex-1 flex items-stretch md:flex-row items-center gap-12">
                 {/*image*/}
                <div className="md:w-1/2 rounded-2xl overflow-hidden ">
                <motion.img initial={{opacity:0,y:50}}
                          whileInView={{opacity:1,y:0}}
                             transition={{duration:0.9,ease:'easeInOut'}}
                       viewport={{once:false,amount:0.2}} 
                       className="w-full h-full object-cover"
                src={assets.profileImg} alt="profile" />
                </div>
                {/*text content*/}
                <motion.div initial={{opacity:0,y:50}}
                 whileInView={{opacity:1,y:0}}
                transition={{duration:0.9,ease:'easeInOut'}}
                viewport={{once:false, amount:0.2}} 
                className="md:w-1/2">
                    <div className="rounded-2xl p-8">
                        <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
                        <p className="text-gray-300 mb-5">I am Gowthami, a Full Stack Developer(Fresher) ans a 2026 graduate with degree in Computer Science & Engineering. I have sucessfully completed professional training in Full Stack Development, wher I gained strong hands-on experience in building full-stack web applications.</p>
                        <p className="text-gray-300 mb-5">I have solid knowledge of frontend development, backend development, and database management, and database management, and I enjoy creating clean, responsive, and user-friendly web applications.I am passionate about learning new technologies, writing efficient code, and solving real-world problems through software development.</p>
                        <p className="text-gray-300 mb-6">As a fresher, I bring a strong learning mindset, adaptability, and enthusiasm to contribute to a professional development team while continuously improving my technical and problem-solving skills.A motivated Full Stack Developer with a background in Computer Science & Enginnering.Skilled in frontend, backend, and database technologies, with hands-on experience in building dynamic web applications. Eager to learn, grow, and contribute to real-world projects in a professional environment.</p>
                        {/* cards*/}
                        <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
                            {
                                aboutInfo.map((data,index)=>(
                                    <div key={index} className="bg-dark-300 rounded-2xl p-6 transistion-transform duration-300 hover:-translate-y-2 cursor-pointer">
                                        <div className="text-purple text-4xl mb-4">
                                            <data.icon/>
                                        </div>
                                        <h3 className="text-xl font-semibold mb:3">{data.title}</h3>
                                        <p className="text-gray-400">{data.description}</p>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>

      </motion.div>
    )
}
export default About;