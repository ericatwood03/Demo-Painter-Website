import React, { useState } from 'react'
import { LuCircleChevronDown } from "react-icons/lu";
import { LuCircleChevronUp } from "react-icons/lu";

function DropButton({isUp}) {
  if(isUp){
    return <LuCircleChevronUp />
  } else {
    return <LuCircleChevronDown />
  }
}

function Bar({title, children}){
    
    function handleClick() {
        setShowDropDown(!showDropdown);
    }

    const [showDropdown, setShowDropDown] = useState(0);
    
    const serviceClass =
        showDropdown
        ? 'max-h-150 transition transition-all transition-discrete duration-300'
        : 'max-h-0 transition transition-all transition-discrete duration-300 overflow-hidden -mb-3'
    
    return (
        <div className='flex flex-col gap-3 border rounded-xl bg-[#EADCC3] border-[#EADCC3] w-8/10 p-4'>
            <div className='flex flex-row'>
                <h1 className='font-bold text-3xl'>{title}</h1>
                <button onClick={handleClick} className='ml-auto text-3xl cursor-pointer'>
                    <DropButton isUp={showDropdown} />
                </button>
            </div>
            <div className={serviceClass}>
                <p className='indent-8'>
                    {children}
                </p>
            </div>  
        </div>
    )
}

function Services({reference}) {

  return (
    <div ref={reference} className=' my-20'>
        <h1 className='text-center text-5xl font-extrabold mb-15'>Services</h1>
        <div className='flex flex-col place-items-center justify-center gap-y-8'>
            <Bar title = 'Interior Painting'>
                            Give your home a fresh, inviting feel with professional interior painting from Painter's World. 
                            Whether you're updating a single room or refreshing your entire home, we work with you to find the 
                            right colors and finishes for your space. Our process focuses on careful surface preparation, 
                            clean application, and attention to detail to achieve a smooth, consistent finish. From living rooms 
                            and bedrooms to kitchens and hallways, 
                            we're here to help bring your vision to life.
            </Bar>
            <Bar title = 'Exterior Painting'>
                            A fresh exterior can completely transform the appearance of your home while helping protect its surfaces 
                            from everyday wear and weather. Painter's World provides exterior painting services designed to give your 
                            property a clean, refreshed look. We focus on proper preparation and quality application to create an even,
                            attractive finish. Whether you're 
                            looking to update your home's color or restore its existing appearance, we're ready to help.
            </Bar>
            <Bar title = 'Cabinet Painting'>
                            Give your kitchen or bathroom a whole new look without the cost and disruption of replacing your cabinets.
                            Our cabinet painting services offer an affordable way to refresh outdated finishes and complement your 
                            existing space. We pay close attention to preparation and application to achieve a smooth, 
                            polished appearance. Whether you prefer a timeless neutral or a bold new color, 
                            we can help give your cabinets a look you'll love.
            </Bar>
            <Bar title = 'Custom Painting'>
                            Looking for something beyond a traditional paint job? Painter's World offers custom painting services to 
                            help add personality and character to your space. From accent walls and unique color combinations to 
                            decorative finishes and creative designs, we can help turn your ideas into something special. 
                            We'll work with your vision to create a result that complements your home and reflects your personal style.
            </Bar>
        </div>
    </div>
  )
}

export default Services