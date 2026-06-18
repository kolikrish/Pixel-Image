"use client";

import { useEffect } from "react";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import SplitType from "split-type";

import Image from "next/image";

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

    split.lines.forEach((line) => {
      const mask = document.createElement("div");
      mask.classList.add("line-mask");
      line.parentNode.insertBefore(mask, line);
      mask.appendChild(line);
    });

    gsap.set(".line", { y: "125%" });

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
        scale: 1,
        x: 0,
        rotation: 0,
        borderRadius: 0,
        duration: 1.5,
        ease: "glide",
      },
      "<"
    );

    tl.to(
      "nav .line",
      {
        y: "0%",
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      },
      "<1"
    );

    tl.to(
      ".hero-header .line",
      {
        y: "0%",
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      },
      "<"
    );

    tl.to(
      ".hero-social .line",
      {
        y: "0%",
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      },
      "<0.25"
    );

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

      {/* Navbar */}
      <nav className="fixed top-0 w-full p-8 flex justify-between items-start z-2">
        <div>
          <a href="#" className="text-white no-underline block">Foundry & Form
            <br />
            Industrial Design Consultancy
          </a>
        </div>

        <div className="flex gap-16 max-[1000px]:flex-col max-[1000px]:items-end max-[1000px]:gap-0">
          <a href="#" className="text-white">
            Work
          </a>
          <a href="#" className="text-white">
            Catalogue
          </a>
          <a href="#" className="text-white">
            About
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative w-full h-screen overflow-hidden">
        {images.map((img, index) => (
          <div key={index}
            className={`intro-img absolute inset-0 overflow-hidden ${
              index === 2 ? "hero-img" : ""
            }`}
          >
            <Image
              src={img}
              fill
              alt={`Industrial Design ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 h-screen px-8 pt-[15svh] pb-[15svh] flex flex-col justify-between z-2 max-[1000px]:pb-8">
          <div className="hero-header w-[60%] max-[1000px]:w-full">
            <h1
              className="text-white text-5xl font-normal leading-[1.1]">
              We design objects that carry the weight
              of their own conviction, where every
              curve and joint exists not for beauty
              but because the material demanded it.
            </h1>
          </div>

          <div className="hero-social text-white">
            <p>Say Hello</p>

            <a href="mailto:info@foundryandform.com" className="block">
              info@foundryandform.com
            </a>

            <a href="#" className="block">
              View Enquiries
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default LandingAnimation;