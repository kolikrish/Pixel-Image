"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useTransition } from "@/context/TransitionContext";

const dissolveCellSize = 16;

const dissolveCharacters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&*+=?!<>[]";

function getRandomCharacter() {
  return dissolveCharacters[
    Math.floor(Math.random() * dissolveCharacters.length)
  ];
}

export default function TransitionOverlay() {
  const gridRef = useRef(null);

  const { isTransitioning, setIsTransitioning } =
    useTransition();

  useEffect(() => {
    const grid = gridRef.current;

    if (!grid) return;

    const rows = Math.ceil(
      window.innerHeight / dissolveCellSize
    );

    const cols = Math.ceil(
      window.innerWidth / dissolveCellSize
    );

    grid.innerHTML = "";

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const cell = document.createElement("div");

        cell.className = "dissolve-cell";

        
        cell.style.position = "absolute";
        cell.style.left = `${col * dissolveCellSize}px`;
        cell.style.top = `${row * dissolveCellSize}px`;
        
        cell.style.width = `${dissolveCellSize}px`;
        cell.style.height = `${dissolveCellSize}px`;
        
        cell.style.display = "flex";
        cell.style.alignItems = "center";
        cell.style.justifyContent = "center";
        cell.style.opacity = "0";

        cell.style.background = "#ff6426";
        cell.style.color = "#000";
        cell.style.fontSize = "11px";

        cell.textContent = getRandomCharacter();
        grid.appendChild(cell);
      }
    }
  }, []);

  useEffect(() => {
    if (!isTransitioning) return;

    const cells =
      gridRef.current?.querySelectorAll(
        ".dissolve-cell"
      );

    if (!cells?.length) return;

    gsap.set(".transition-overlay", {
      pointerEvents: "auto",
    });

    const tl = gsap.timeline({
      onComplete: () => {
        setIsTransitioning(false);

        gsap.set(".transition-overlay", {
          pointerEvents: "none",
        });
      },
    });

    tl.to(cells, {
      opacity: 1,
      duration: .3,
      stagger: {
        amount: .5,
        from: "random",
      },
    });

    tl.to(cells, {
      opacity: 0,
      duration: 0.3,
      stagger: {
        amount: .5,
        from: "random",
      },
    });
  }, [
    isTransitioning,
    setIsTransitioning,
  ]);

  return (
    <div className="transition-overlay fixed inset-0 z-9999 pointer-events-none">
      <div
        ref={gridRef}
        className="dissolve-grid relative w-full h-full"
      />
    </div>
  );
}

