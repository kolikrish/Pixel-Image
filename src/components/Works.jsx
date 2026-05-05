"use client"

import React from 'react'
import PixelImage from './PixelImage'
import Image from 'next/image'

const Works = () => {
    const projectData = [
        {
            title: "Architecture Study",
            year: "2024",
            image: "/works/architecture.jpg"
        },
        {
            title: "Urban Landscapes",
            year: "2024",
            image: "/works/urban.jpg"
        },
        {
            title: "Abstract Forms",
            year: "2023",
            image: "/works/abstract.jpg"
        },
        {
            title: "Light & Shadow",
            year: "2023",
            image: "/works/light-shadow.jpg"
        },
    ]

    // Next.js Image requires width and height for static images,
    // and should use correct src (public/ path is root).
    // Use priority for above-the-fold images if needed.
    // You may adjust width/height as per your designs.

    return (
        <section className='w-full px-[5vw] py-[10vw] bg-white text-black font-sans'>
            <div className='flex justify-between items-end mb-[8vw] border-b border-black/10 pb-[2vw]'>
                <h2 className='text-[8vw] font-playfair tracking-tighter uppercase leading-[.8] font-medium'>
                    Selected <br /> <span className='italic font-normal'>Works</span>
                </h2>
                <div className='flex flex-col gap-4 max-w-[20vw]'>
                    <span className='w-[3vw] h-px bg-black'></span>
                    <p className='text-[.9vw] uppercase tracking-tighter leading-tight font-mono'>
                        Crafting digital experiences where every pixel counts. Exploring the tension between abstraction and clarity.
                    </p>
                </div>
            </div>

            {/* ASYMMETRICAL GRID RECREATION WITH PIXEL REVEAL */}
            <div className='flex flex-wrap items-start justify-between mb-8'>
                {/* PROJECT 01 & 02 */}
                <div className='flex w-full justify-between mb-[12vw] gap-[2vw]'>
                    <div className='w-7/12'>
                        <PixelImage 
                            className='h-[35vw] w-full rounded-sm' 
                            pxSteps={[2, 4, 8, 12, 100]}
                            speed={70}
                        >
                            <Image 
                                src={projectData[0].image}
                                alt={projectData[0].title}
                                className="w-full h-full object-cover" 
                                width={1200}
                                height={1000}
                                sizes="(max-width: 1000px) 100vw, 60vw"
                                priority
                            />
                        </PixelImage>
                        <div className='mt-5 flex justify-between items-start font-mono text-[.9vw] uppercase tracking-tighter'>
                            <p>01 — {projectData[0].title}</p>
                            <p className='text-black/40'>{projectData[0].year}</p>
                        </div>
                    </div>
                    <div className='w-4/12 mt-[10vw]'>
                        <PixelImage 
                            className='h-[22vw] w-full rounded-sm'
                            pxSteps={[3, 6, 10, 15, 100]}
                            speed={90}
                        >
                            <Image 
                                src={projectData[1].image} 
                                alt={projectData[1].title} 
                                className="w-full h-full object-cover" 
                                width={900}
                                height={700}
                                sizes="(max-width: 1000px) 100vw, 40vw"
                                priority
                            />
                        </PixelImage>
                        <div className='mt-5 flex justify-between items-start font-mono text-[.9vw] uppercase tracking-tighter'>
                            <p>02 — {projectData[1].title}</p>
                            <p className='text-black/40'>{projectData[1].year}</p>
                        </div>
                    </div>
                </div>

                {/* PROJECT 03 & 04 */}
                <div className='flex w-full justify-between items-start mb-[12vw] gap-[4vw] px-[4vw]'>
                    <div className='w-5/12 mt-[4vw]'>
                        <PixelImage 
                            className='h-[28vw] w-full rounded-sm'
                            pxSteps={[2, 5, 8, 12, 100]}
                        >
                            <Image 
                                src={projectData[2].image} 
                                alt={projectData[2].title} 
                                className="w-full h-full object-cover" 
                                width={900}
                                height={800}
                                sizes="(max-width: 1000px) 100vw, 35vw"
                                priority
                            />
                        </PixelImage>
                        <div className='mt-5 flex justify-between items-start font-mono text-[.9vw] uppercase tracking-tighter'>
                            <p>03 — {projectData[2].title}</p>
                            <p className='text-black/40'>{projectData[2].year}</p>
                        </div>
                    </div>
                    <div className='w-5/12 mt-[15vw]'>
                        <PixelImage 
                            className='h-[32vw] w-full rounded-sm'
                            pxSteps={[2, 6, 12, 20, 100]}
                            speed={60}
                        >
                            <Image 
                                src={projectData[3].image} 
                                alt={projectData[3].title} 
                                className="w-full h-full object-cover" 
                                width={900}
                                height={900}
                                sizes="(max-width: 1000px) 100vw, 35vw"
                                priority
                            />
                        </PixelImage>
                        <div className='mt-5 flex justify-between items-start font-mono text-[.9vw] uppercase tracking-tighter'>
                            <p>04 — {projectData[3].title}</p>
                            <p className='text-black/40'>{projectData[3].year}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Works;