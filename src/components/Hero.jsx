import React from 'react'

const Hero = () => {
  return (
    <header className='relative h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white px-[5vw] pt-[15vw] pb-[5vw]'>
      <div className="absolute top-0 left-0 w-full h-full opacity-60 pointer-events-none">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover grayscale opacity-70"
          src="https://player.vimeo.com/progressive_redirect/playback/792718372/rendition/1080p/file.mp4?loc=external&log_user=0&signature=978abf9e4b33e3e143901fbcbf68e159d90d5eeb95ed25f8378d341514009cf8"
        />
      </div>

      <nav className="absolute top-0 left-0 w-full p-[3vw] flex justify-between items-center text-[.9vw] tracking-wider uppercase z-20 font-mono">
        <div className="font-bold text-[1.2vw]">PIXEL IMAGE™</div>
        <div className="flex gap-[2vw]">
          <span>Work</span>
          <span>Agency</span>
          <span>Vision</span>
          <span>Contact</span>
        </div>
        <div className="px-[1.5vw] py-[.6vw] border border-white/30 rounded-full hover:bg-white hover:text-black transition-colors duration-500 cursor-pointer">
          Let's talk
        </div>
      </nav>

      <div className="relative z-10 flex flex-col items-center justify-center -mt-[5vw]">
        <h1 className="text-[10vw] font-playfair leading-[.8] tracking-tighter text-center uppercase translate-y-[-2vw]">
          Digital-first <br /> <span className="italic font-normal">Design Agency</span>
        </h1>
        <div className="flex w-full justify-between items-end mt-[5vw] font-mono text-[.9vw] uppercase tracking-tighter">
            <p className="w-1/4">Unlocking Potential <br /> Through Motion & Code</p>
            <p className="w-1/4 text-center">BASED IN <br /> MONTRÉAL (QC) — CAN</p>
            <p className="w-1/4 text-right">EST. 2024 — VOL. 01</p>
        </div>
      </div>
    </header>
  )
}

export default Hero