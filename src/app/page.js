import Hero from '@/components/Hero'
import LandingAnimation from '@/components/LandingAnimation'
import ScrollAnimation from '@/components/ScrollAnimation'
import Works from '@/components/Works'
import React from 'react'

const page = () => {
  return (
    <>
      <LandingAnimation />
      {/* <Hero /> */}
      <Works />
      <ScrollAnimation />
    </>
  )
}

export default page