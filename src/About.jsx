import React from 'react'

function About({reference}) {
  return (
    <div ref={reference} className='flex flex-col h-auto sm:h-260 bg-[#F8F4ED]'>
        <div className=' rounded-xl flex flex-col place-self-center items-center w-8/10 max-w-120 bg-[#EADCC3] gap-y-8 px-2 sm:px-25 py-14 my-20'>
            <h1 className=' text-5xl font-extrabold'> About Us </h1>
            <p className=' text-lg sm:text-xl text-center'>
              At Painter's World, we believe a fresh coat of paint can make all the difference. We're dedicated to helping homeowners bring new life to their spaces through quality painting services and attention to detail.
              <br />
              <br />
              Whether it's refreshing a single room, updating kitchen cabinets, or transforming the exterior of your home, we approach every project with care and a commitment to beautiful results.
              <br />
              <br />
              Our goal is simple: make the painting process easy and leave every customer with a space they're proud of.
            </p>
        </div>
    </div>
  )
}

export default About