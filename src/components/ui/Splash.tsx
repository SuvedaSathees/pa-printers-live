"use client";

import { useEffect, useState } from "react";
import Loading from "@/app/loading";
import styles from "./Splash.module.css";

/** Brief branded loading screen on the first visit, then fades away. */
export function Splash() {
  const [phase, setPhase] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    const done = () => {
      setTimeout(() => setPhase("hide"), 1400);
      setTimeout(() => setPhase("gone"), 1950);
    };
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={phase === "hide" ? `${styles.wrap} ${styles.hide}` : styles.wrap} aria-hidden={phase === "hide"}>
      <Loading />
    </div>
  );
}
