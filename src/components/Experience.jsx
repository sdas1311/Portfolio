import React from 'react'
import { EXPERIENCES } from '../constants'

const Experience = () => {
  return (
    <div className='border-b border-neutral-900 pb-4'>
        <h1 className='my-20 text-center text-4xl'>Experience</h1>
        <div>
            {EXPERIENCES.map((experience, index) => (
                <div key={index} className='mb-12 flex flex-wrap lg:justify-center'>
                    <div className='w-full lg:w-1/4'>
                        <p className='mb-2 text-sm text-neutral-400'>{experience.year}</p>
                    </div>
                    <div className='w-full max-w-xl lg:w-3/4'>
                        <h2 className='mb-2 text-xl font-semibold text-white'>
                            {experience.role} <span className='text-sm text-purple-300'>- {experience.company}</span>
                        </h2>
                        <ul className='mb-4 list-disc pl-5 text-neutral-300'>
                            {experience.highlights.map((point, i) => (
                                <li key={i} className='mb-1'>{point}</li>
                            ))}
                        </ul>
                        <div className='flex flex-wrap'>
                            {experience.technologies.map((tech, i) => (
                                <span key={i} className='bg-neutral-900 text-neutral-300 px-2 py-1 rounded-md mr-2 mb-2 text-sm'>{tech}</span>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Experience
