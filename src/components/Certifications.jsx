import React from 'react'
import { CERTIFICATIONS } from '../constants'

const Certifications = () => {
  return (
    <div className='border-b border-neutral-900 pb-4'>
        <h1 className='my-20 text-center text-4xl'>Certifications & Publications</h1>
        <ul className='mx-auto max-w-3xl'>
            {CERTIFICATIONS.map((cert, index) => (
                <li key={index} className='mb-4 flex flex-row justify-between gap-4 rounded-xl bg-neutral-900 px-5 py-4'>
                    {cert.link ? (
                        <a href={cert.link} target='_blank' rel='noreferrer' className='text-white hover:underline'>{cert.title}</a>
                    ) : (
                        <span className='text-white'>{cert.title}</span>
                    )}
                    <span className='text-neutral-400'>{cert.year}</span>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Certifications
