import {motion} from 'framer-motion'
import { FaDribbble, FaEnvelope, FaGithub, FaLinkedin, FaMapMarkedAlt, FaPhone, FaTwitter,FaInstagram } from 'react-icons/fa';
const Contact=()=>{
    return(
         <motion.div initial={{opacity:0,y:50}}
       whileInView={{opacity:1,y:0}}
       transition={{duration:1,ease:'easeInOut'}}
       viewport={{once:false,amount:0.2}} 
       id='contact' className='py-20 bg-dark-200'>
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>
                Get In <span className='text-purple'>Touch</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>have a project in mind or want to collabrate? Let's talk!</p>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
                <div>
                    <form className='space-y-6'>
                        <div>
                            <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>
                            <input type="text" className='w-full bg-dark-300 border-dark-400 rounded-lg px-4 py-3 outline-none' />
                        </div>
                        <div>
                            <label htmlFor="name" className='block text-gray-300 mb-2'>Email Address</label>
                            <input type="email" className='w-full bg-dark-300 border-dark-400 rounded-lg px-4 py-3 outline-none' />
                        </div>
                        <div>
                            <label htmlFor="name" className='block text-gray-300 mb-2'>Your Message</label>
                            <textarea type="text" className='w-full bg-dark-300 h-40 border-dark-400 rounded-lg px-4 py-3 outline-none' />
                        </div>
                        <button type='submit' className='px-20 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transistion duration-300 cursor-pointer'>Send</button>
                    </form>
                </div>
                <div className='space-y-10 pl-22'>
                    <div className='flex items-start'>
                        <div className='text-purple text-2xl mr-4'>
                            <FaMapMarkedAlt/>
                        </div>
                        <div>
                            <h3 className='text-lg  font-semibold mb-2'>Location</h3>
                            <p className='text-gray-400'>Tirupati, Andhra Pradesh</p>
                        </div>
                    </div>
                    <div className='flex items-start'>
                        <div className='text-purple text-2xl mr-4'>
                            <FaEnvelope/>
                        </div>
                        <div>
                            <h3 className='text-lg  font-semibold mb-2'>Email</h3>
                            <p className='text-gray-400'>internvasu2004@gmail.com</p>
                        </div>
                    </div>
                    <div className='flex items-start'>
                        <div className='text-purple text-2xl mr-4'>
                           <FaPhone/>
                        </div>
                        <div>
                            <h3 className='text-lg  font-semibold mb-2'>Phone</h3>
                            <p className='text-gray-400'>7013690205</p>
                        </div>
                    </div>
                    <div className='pt-4'>
                        <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
                        <div className='flex space-x-4'>
                            <a href='https://github.com/gowthami-29' target='_blank' rel='noopener noreferrer' title='https://github.com/gowthami-29' className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transistion duration-300'>
                                <FaGithub/>
                            </a>
                             <a href='https://www.linkedin.com/in/gowthami-kanchi-16a2072b4/' target='_blank' rel='noopener noreferrer' title='https://www.linkedin.com/in/gowthami-kanchi-16a2072b4/' className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-orange hover:bg-orange-400 hover:text-white transistion duration-300'>
                                <FaLinkedin/>
                            </a>
                             <a href='https://x.com/gowthami_kanchi' target='_blank' title='https://x.com/gowthami_kanchi' rel='noopener noreferrer' className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white transistion duration-300'>
                                <FaTwitter/>
                            </a>
                             <a href='https://www.instagram.com/gowthami_.29' title='https://www.instagram.com/gowthami_.29'target='_blank' rel='noopener noreffer' className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-pink hover:text-white transistion duration-300'>
                                <FaInstagram/>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
       </motion.div>
    )

}
export default Contact;