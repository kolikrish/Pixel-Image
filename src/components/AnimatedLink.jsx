"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "@/context/TransitionContext";

export default function AnimatedLink({
  href,
  children,
  className,
}) {
  const router = useRouter();

  const {
    setIsTransitioning,
  } = useTransition();

  const handleClick = () => {
    setIsTransitioning(true);

    setTimeout(() => {
      router.push(href);
    }, 600);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
    >
      {children}
    </button>
  );
}
