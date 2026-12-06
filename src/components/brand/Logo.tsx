import Image from "next/image";
import styles from "./Logo.module.css";

type LogoProps = {
  /** kept for compatibility; the official logo artwork is used for both */
  variant?: "full" | "mark";
  className?: string;
  title?: string;
  /** Set when the logo is purely decorative (e.g. next to the business name). */
  decorative?: boolean;
};

/** The official PA Printers logo (public/images/pa-logo.png). */
export function Logo({ className, title = "PA Printers – Offset, Digital Printers", decorative }: LogoProps) {
  return (
    <Image
      src="/images/pa-logo.png"
      alt={decorative ? "" : title}
      width={512}
      height={448}
      sizes="160px"
      className={[styles.logo, className].filter(Boolean).join(" ")}
    />
  );
}
