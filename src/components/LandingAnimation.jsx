"use client";

import { useEffect } from "react";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import SplitType from "split-type";

import Image from "next/image";
import Hero from "./Hero";

gsap.registerPlugin(CustomEase);

const LandingAnimation = () => {
  useEffect(() => {
    CustomEase.create("hop", "0.9, 0, 0.1, 1");
    CustomEase.create("glide", "0.8, 0, 0.2, 1");

    const introImages = document.querySelectorAll(".intro-img");

    const introImgScale = 0.2;
    const introImgGap = 40;
    const introImgRotations = [-15, 5, -7.5, 10, -2.5];

    const introImgScaledWidth = window.innerWidth * introImgScale;
    const introImgRowWidth = introImgScaledWidth * 5 + introImgGap * 4;
    const introImgCenteredX =
      (window.innerWidth - introImgRowWidth) / 2;
    const introImgOffScreenX =
      introImgCenteredX - window.innerWidth * 1.3;

    introImages.forEach((img, i) => {
      const centeredX =
        introImgCenteredX +
        i * (introImgScaledWidth + introImgGap) +
        introImgScaledWidth / 2 -
        window.innerWidth / 2;

      const offScreenX =
        introImgOffScreenX +
        i * (introImgScaledWidth + introImgGap) +
        introImgScaledWidth / 2 -
        window.innerWidth / 2;

      gsap.set(img, {
        scale: introImgScale,
        x: offScreenX,
        rotation: introImgRotations[i],
        borderRadius: "2.5rem",
      });

      img.dataset.centeredX = centeredX;
    });

    const split = new SplitType(
      "nav a, .hero-header h1, .hero-social p, .hero-social a",
      {
        types: "lines",
        lineClass: "line",
      }
    );

    const lines = split.lines ?? [];

    lines.forEach((line) => {
      const mask = document.createElement("div");
      mask.classList.add("line-mask");
      line.parentNode.insertBefore(mask, line);
      mask.appendChild(line);
    });

    if (lines.length) {
      gsap.set(lines, { y: "125%" });
    }

    const tl = gsap.timeline({ delay: 1 });

    tl.to(".preloader", {
      scaleX: 1,
      duration: 1.5,
      ease: "glide",
      onComplete: () => {
        gsap.set(".preloader", {
          transformOrigin: "right",
        });
      },
    });

    tl.to(".preloader", {
      scaleX: 0,
      duration: 1.25,
      ease: "hop",
    });

    tl.to(
      ".preloader-overlay",
      {
        clipPath:
          "polygon(0% 0%,100% 0%,100% 0%,0% 0%)",
        duration: 1,
        ease: "hop",
      },
      "<0.75"
    );

    tl.to(
      introImages,
      {
        x: (i, el) => parseFloat(el.dataset.centeredX),
        duration: 1.5,
        ease: "glide",
        stagger: 0.025,
      },
      "<"
    );

    tl.to(
      ".intro-img:nth-child(1), .intro-img:nth-child(2)",
      {
        x: "-100vw",
        duration: 1.5,
        ease: "glide",
      },
      "spread"
    );

    tl.to(
      ".intro-img:nth-child(4), .intro-img:nth-child(5)",
      {
        x: "100vw",
        duration: 1.5,
        ease: "glide",
      },
      "spread"
    );

    tl.to(
      ".hero-img",
      {
        scale:1,
        x: 0,
        rotation: 0,
        borderRadius: 0,
        duration: 1.5,
        ease: "glide",
      },
      "<"
    );

    const navLines = gsap.utils.toArray("nav .line");
    const heroHeaderLines = gsap.utils.toArray(".hero-header .line");
    const heroSocialLines = gsap.utils.toArray(".hero-social .line");

    if (navLines.length) {
      tl.to(
        navLines,
        {
          y: "0%",
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
        },
        "<1"
      );
    }

    if (heroHeaderLines.length) {
      tl.to(
        heroHeaderLines,
        {
          y: "0%",
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
        },
        "<"
      );
    }

    if (heroSocialLines.length) {
      tl.to(
        heroSocialLines,
        {
          y: "0%",
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
        },
        "<0.25"
      );
    }

    return () => {
      split.revert();
      tl.kill();
    };
  }, []);

  const images = [
    "/works/abstract.jpg",
    "/works/architecture.jpg",
    "/works/light-shadow.jpg",
    "/works/mountain.jpg",
    "/works/nature.jpg",
  ];

  return (
    <>
      {/* Preloader */}
      <div className="preloader-overlay fixed top-0 w-full h-screen bg-[#0f0f0f] z-10">
        <div className="preloader absolute top-0 w-full h-2 bg-white scale-x-0 origin-left"/></div>

      {/* Hero */}
      <section className="landing-animation relative w-full h-screen overflow-hidden">
        {images.map((img, index) => (
          <div key={index}
            className={`intro-img absolute inset-0 overflow-hidden ${
              index === 2 ? "hero-img" : ""
            }`}>

            <Image src={img} fill
              alt={`Industrial Design ${index + 1}`}
              sizes="100vw"
              className="w-full h-full object-cover"/>

            <Hero />
          </div>
        ))}
      </section>
    </>
  );
}

export default LandingAnimation;
