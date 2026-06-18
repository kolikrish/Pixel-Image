"use client"

import React, { useEffect, useRef, Children, cloneElement, isValidElement } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_PX_STEPS = [2, 5, 6, 8, 100]

const PixelImage = ({
  children,
  pxSteps = DEFAULT_PX_STEPS,
  triggerStart = 'top+=20% bottom',
  speed = 80,
  initialDelay = 300,
  className = '',
  style = {},
}) => {

  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const stateRef = useRef({ pxIndex: 0, imgRatio: 1, img: null })
  const triggersRef = useRef([])
  
  // Find the image source from children
  let foundSrc = null;
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.props && child.props.src) {
      foundSrc = typeof child.props.src === 'string' ? child.props.src : child.props.src?.src;
    }
  });

  useEffect(()=>{
    if (!foundSrc) return;

    const container = containerRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const state = stateRef.current

    const render = () => {
      if (!state.img) return
      const { offsetWidth: cw, offsetHeight: ch } = container
      if (cw === 0 || ch === 0) return;
      
      canvas.width = cw
      canvas.height = ch

      const w = cw * 1.05
      const h = ch * 1.05
      let newWidth = w, newHeight = h, newX = 0, newY = 0

      if (w / h > state.imgRatio) {
        newHeight = Math.round(w / state.imgRatio)
      } else {
        newWidth = Math.round(h * state.imgRatio)
        newX = (w - newWidth) / 2
      }

      const size = pxSteps[state.pxIndex] * .01
      ctx.imageSmoothingEnabled = size === 1
      ctx.clearRect(0, 0, cw, ch)
      
      // Draw to a smaller buffer first for pixelation
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = Math.max(1, Math.round(w * size));
      tempCanvas.height = Math.max(1, Math.round(h * size));
      const tempCtx = tempCanvas.getContext('2d');
      if (!tempCtx) return;
      tempCtx.imageSmoothingEnabled = false;
      tempCtx.drawImage(state.img, 0, 0, tempCanvas.width, tempCanvas.height);
      
      // Draw back to main canvas
      ctx.drawImage(tempCanvas, 0, 0, tempCanvas.width, tempCanvas.height, newX, newY, newWidth, newHeight);
    }

    const animatePixels = ()=>{
      if (state.pxIndex < pxSteps.length){
        setTimeout(()=>{
          render()
          state.pxIndex ++
          animatePixels()
        }, 
        state.pxIndex === 0 ? initialDelay : speed
      )
      }
    }

    const img = new Image()
    img.crossOrigin = 'anonymous'
    
    img.onload = ()=>{
      state.imgRatio = img.width / img.height
      state.img = img
      render()

      window.addEventListener('resize', render)

      const t1 = ScrollTrigger.create({
        trigger: container,
        start: triggerStart,
        onEnter: animatePixels,
        once: true,
      })
      
      const t2 = ScrollTrigger.create({
        trigger: container,
        start: "top bottom",
        onEnter: ()=> gsap.to(container, { opacity: 1, duration: 0.5 }),
        onUpdate: (self) => {
          if (self.isActive && container.style.opacity === "0") {
             gsap.set(container, { opacity: 1 });
          }
        },
        once: true,
      })
      
      triggersRef.current = [t1, t2];
    }

    img.src = foundSrc;

    return () => {
      window.removeEventListener('resize', render)
      triggersRef.current.forEach(t => t.kill())
    }

  }, [foundSrc, pxSteps, triggerStart, speed, initialDelay])


  const wrappedChildren = Children.map(children, (child)=>{
    if (!isValidElement(child)) return child;

    if (child.props && child.props.src) {
      return cloneElement(child, {
        style: { ...child.props.style, position: 'absolute', opacity: 0, pointerEvents: 'none' },
      })
    }
    return child;
  })


  return (
    <div ref={containerRef} className={`relative opacity-0 overflow-hidden ${className}`} style={style}>
      {wrappedChildren}
      <canvas ref={canvasRef} className='absolute size-full inset-0'></canvas>
    </div>
  )
}

export default PixelImage
