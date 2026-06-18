"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import Image from "next/image";

const PROJECTS = [
    { name: "Fieldnotes", year: 2020, img: "/images/img1.webp"},
    { name: "Redline", year: 2021, img: "/images/img2.webp"},
    { name: "Gallery walk", year: 2019, img: "/images/img3.webp"},
    { name: "Side Profile", year: 2022, img: "/images/img4.webp"},
    { name: "Open Mic", year: 2023, img: "/images/img5.webp"},
    { name: "Backboard", year: 2024, img: "/images/img6.webp"},
    { name: "Afterglow", year: 2021, img: "/images/img7.webp" },
    { name: "Hill House", year: 2020, img: "/images/img8.webp"},
    { name: "Low Tide", year: 2018, img: "/images/img9.webp" },
    { name: "Timepiece", year: 2019, img: "/images/img10.webp" },
    { name: "Close Focus", year: 2022, img: "/images/img11.webp"},
    { name: "AirFrame", year: 2023, img: "/images/img12.webp" },
    { name: "Hardcase", year: 2024, img: "/images/img13.webp" },
    { name: "Deep Red", year: 2021, img: "/images/img14.webp" },
    { name: "Fast Track", year: 2025, img: "/images/img15.webp" },
    { name: "Night Shift", year: 2026, img: "/images/img16.webp" },
];

const PROJECTS_PER_ROW = 9;
const TOTAL_ROWS = 10;

export default function ScrollAnimation() {
    const sectionRef = useRef(null);
    const rowsRef = useRef([]);
    const rowStartWidth = useRef(125);
    const rowEndWidth = useRef(500);

    useEffect(() => {
        // Initialize Lenis
        const lenis = new Lenis({
            autoRaf: true,
        });

        const section = sectionRef.current;
        if (!section) return;

        const rows = rowsRef.current;
        const isMobile = window.innerWidth < 1000;
        rowStartWidth.current = isMobile ? 250 : 125;
        rowEndWidth.current = isMobile ? 750 : 500;

        const firstRow = rows[0];
        if (firstRow) {
            firstRow.style.width = `${rowEndWidth.current}%`;
            const expandedRowHeight = firstRow.offsetHeight;
            firstRow.style.width = "";

            const sectionGap = parseFloat(getComputedStyle(section).gap) || 0;
            const sectionPadding = parseFloat(getComputedStyle(section).paddingTop) || 0;

            const expandedSectionHeight =
                expandedRowHeight * rows.length +
                sectionGap * (rows.length - 1) +
                sectionPadding * 2;

            section.style.height = `${expandedSectionHeight}px`;
        }

        function onScrollUpdate() {
            const scrollY = window.scrollY;
            const viewportHeight = window.innerHeight;

            rows.forEach((row) => {
                if (!row) return;
                const rect = row.getBoundingClientRect();
                const rowTop = rect.top + scrollY;
                const rowBottom = rowTop + rect.height;

                const scrollStart = rowTop - viewportHeight;
                const scrollEnd = rowBottom;

                let progress = (scrollY - scrollStart) / (scrollEnd - scrollStart);
                progress = Math.max(0, Math.min(1, progress));

                const width =
                    rowStartWidth.current +
                    (rowEndWidth.current - rowStartWidth.current) * progress;
                row.style.width = `${width}%`;
            });
        }

        gsap.ticker.add(onScrollUpdate);

        const handleResize = () => {
            const isMobile = window.innerWidth < 1000;
            rowStartWidth.current = isMobile ? 250 : 125;
            rowEndWidth.current = isMobile ? 750 : 500;

            if (firstRow) {
                firstRow.style.width = `${rowEndWidth.current}%`;
                const newRowHeight = firstRow.offsetHeight;
                firstRow.style.width = "";

                const sectionGap = parseFloat(getComputedStyle(section).gap) || 0;
                const sectionPadding = parseFloat(getComputedStyle(section).paddingTop) || 0;

                const newSectionHeight =
                    newRowHeight * rows.length +
                    sectionGap * (rows.length - 1) +
                    sectionPadding * 2;

                section.style.height = `${newSectionHeight}px`;
            }
        };

        window.addEventListener("resize", handleResize);

        return () => {
            gsap.ticker.remove(onScrollUpdate);
            window.removeEventListener("resize", handleResize);
            lenis.destroy();
        };
    }, []);

    const rowsData = [];
    let currentProjectIndex = 0;

    for (let r = 0; r < TOTAL_ROWS; r++) {
        const projects = [];
        for (let c = 0; c < PROJECTS_PER_ROW; c++) {
            projects.push(PROJECTS[currentProjectIndex % PROJECTS.length]);
            currentProjectIndex++;
        }
        rowsData.push(projects);
    }

    return (
        <>
            <style>{`
                @import url("https://fonts.cdnfonts.com/css/pp-nenue-montreal");
                
                .scroll-animation-container {
                    background: #000;
                    // background: #FFF;
                    color: #fff;
                    overflow-x: hidden;
                    font-family: "PP Neue Montreal", sans-serif;
                }
                .intro, .outro {
                    position: relative;
                    width: 100%;
                    height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 2rem;
                    text-transform: uppercase;
                }
                .projects-section {
                    position: relative;
                    width: 100%;
                    padding: 0.5rem 0;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.5rem;
                }
                .projects-row {
                    width: 125%;
                    display: flex;
                    gap: 1rem;
                    will-change: width;
                }
                .project {
                    flex: 1;
                    aspect-ratio: 7/5;
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                }
                .project-img {
                    flex: 1;
                    min-height: 0;
                    overflow: hidden;
                }
                .project-img img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .project-info {
                    display: flex;
                    justify-content: space-between;
                    padding: 0.25rem 0;
                }
                .project-info p {
                    font-size: 0.75rem;
                    text-transform: uppercase;
                    margin: 0;
                }
            `}</style>

            <div className="scroll-animation-container">

                <section ref={sectionRef} className="projects-section">
                    {rowsData.map((rowProjects, rowIndex) => (
                        <div
                            key={rowIndex}
                            className="projects-row"
                            ref={(el) => {
                                if (el) rowsRef.current[rowIndex] = el;
                            }}
                        >
                            {rowProjects.map((project, colIndex) => (
                                <div key={colIndex} className="project">
                                    <div className="project-img">
                                        <Image
                                            src={project.img}
                                            alt={project.name}
                                            width={700}
                                            height={500}
                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    </div>
                                    <div className="project-info">
                                        <p>{project.name}</p>
                                        <p>{project.year}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </section>
          

                <section className="outro">
                    <p>The End</p>
                </section>
            </div>
        </>
    );
}
