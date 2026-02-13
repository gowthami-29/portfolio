import {motion} from 'framer-motion'
import { projectsData } from '../assets/assets';
import ProjectCard from './ProjectCard';
const Projects=()=>{
   return(
    <motion.div initial={{opacity:0,y:50}}
       whileInView={{opacity:1,y:0}}
       transition={{duration:1,ease:'easeInOut'}}
       viewport={{once:false,amount:0.2}} 
       id='projects' className='py-20 bg-dark-200'>
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center px-6'>My <span className='text-purple '>Projects</span></h2>
        </div>
        <p className='text-gray-400 text-center max-w-2xl mx-auto'>A selction of my recent work</p>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
            {/* project card*/}
            {projectsData.map((project,index)=>(
                <ProjectCard key={index} {...project}/>
            )
            )}

        </div>
    </motion.div>
   )
}
export default Projects;
