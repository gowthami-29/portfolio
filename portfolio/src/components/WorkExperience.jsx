import {motion } from 'framer-motion'
import { workData } from '../assets/assets';

const WorkExperience=()=>{
    return(
         <motion.div
       initial={{opacity:0,y:50}}
       whileInView={{opacity:1,y:0}}
       transition={{duration:1,ease:'easeInOut'}}
       viewport={{once:false,amount:0.2}} 
       id='experience' className='py-20 bg-dark-100'>
        <div className='container mx-auto px-6 '>
            <h2 className='text-center text-3xl font-bold mb-4'>Work <span>Experience</span></h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>My professional journey so far</p>
            <div className='max-w-3xl mx-auto'>
                <div className='space-y-12'>
                    {
                        workData.map((data,index)=>(
                            <div key={index} className=' relative pl-12 before:content-[] before:absolute before:left-0 before:top-0 before:w-[2px] before:h-full befor:bg-purple cursor-pointer hover:-translate-y-2 transistion-all duration-300' >
                                {/*timeline*/}
                                <div className='absolute left-[-0.5 rem] top-0 w-6 h-6 rounded-full bg-purple'>

                                </div>
                                {/*box*/}
                                <div className='bg-dark-300 rounded-2xl p-6'>
                                    <div className='flex justify-between items-start mb-2'>
                                        <h3 className='text-xl font-semibold'>
                                            {data.role}
                                        </h3>
                                        <span className='px-3 py-1 bg-purple rounded-full md:text-sm'>{data.duration}</span>
                                    </div>
                                    <p className='text-gray-400 mb-2'>{data.company}</p>
                                    <p className='text-gray-300 mb-2'>{data.description}</p>
                                </div>
                            </div>
                        ))
                    }

                </div>
            </div>

        </div>
       </motion.div>
    )
}
export default WorkExperience;