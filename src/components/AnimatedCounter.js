/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

export default function AnimatedCounter({ value, suffix = "", className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    const numericPart = parseInt(value, 10);
    if (isNaN(numericPart)) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, numericPart, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.floor(v).toString()),
    });

    return () => controls.stop();
  }, [isInView, value]);

  const suffixPart = value.toString().replace(/^\d+/, "");

  return (
    <span ref={ref} className={className}>
      {display}
      {suffixPart || suffix}
    </span>
  );
}
