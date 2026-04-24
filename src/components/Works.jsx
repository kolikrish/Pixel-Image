"use client"

import React from 'react'
import PixelImage from './PixelImage'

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
                            <img src="/works/architecture.jpg" alt="work" className="w-full h-full object-cover" />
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
                            <img src="/works/urban.jpg" alt="work" className="w-full h-full object-cover" />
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
                            <img src="/works/abstract.jpg" alt="work" className="w-full h-full object-cover" />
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
                            <img src="/works/light-shadow.jpg" alt="work" className="w-full h-full object-cover" />
                        </PixelImage>
                        <div className='mt-5 flex justify-between items-start font-mono text-[.9vw] uppercase tracking-tighter'>
                            <p>04 — {projectData[3].title}</p>
                            <p className='text-black/40'>{projectData[3].year}</p>
                        </div>
                    </div>
                </div>
            </div>

            <footer className='border-t border-black/10 pt-[5vw] mt-[5vw] flex justify-between text-[.9vw] font-mono uppercase text-black/40'>
                <p>© 2024 Pixel Image™ — All Rights Reserved</p>
                <div className='flex gap-[2vw]'>
                    <span>Twitter</span>
                    <span>Instragram</span>
                    <span>LinkedIn</span>
                </div>
            </footer>
        </section>
    )
}

export default Works;