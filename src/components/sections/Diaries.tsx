import Image from "next/image";
import { ArrowRight, CalendarRange, Check, Gift, KeyRound, PenLine } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/data/site";
import { EnquireLink } from "./EnquireLink";
import styles from "./Diaries.module.css";

const reasons = [
  "Undated format — start using it any time of the year",
  "2027 to 2029 mentioned, so one diary stays useful for three years",
  "Custom logo and branding for corporate orders",
  "Perfect for premium gift combo sets",
];

const combo = [
  { icon: CalendarRange, label: "Diary" },
  { icon: PenLine, label: "Pen" },
  { icon: CalendarRange, label: "Calendar" },
  { icon: KeyRound, label: "Keychain" },
];

export function Diaries() {
  return (
    <section id="diaries" className={`section ${styles.diaries}`} aria-labelledby="diaries-title">
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.visual} variant="scale">
          <div className={styles.photo}>
            <Image src={photos.bookDiaries.src} alt="Custom-branded undated corporate diaries" fill sizes="(max-width: 900px) 100vw, 540px" />
          </div>
          <div className={styles.badge} aria-hidden="true">
            <span className={styles.badgeTop}>Valid</span>
            <span className={styles.badgeYears}>2027</span>
            <span className={styles.badgeTo}>to</span>
            <span className={styles.badgeYears}>2029</span>
          </div>
          <div className={styles.comboCard}>
            <p className={styles.comboTitle}>
              <Gift size={16} aria-hidden="true" /> Premium gift combo
            </p>
            <ul className={styles.comboList}>
              {combo.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className={styles.copy} delay={100}>
          <p className="eyebrow">Undated diaries</p>
          <h2 id="diaries-title" className={`section-title ${styles.title}`}>
            One diary. <span>Three years</span> of use.
          </h2>
          <p className={styles.lead}>
            Our undated diaries stay useful for up to three years — there&rsquo;s no need to reprint every year. Custom
            branded for corporates, and ideal for premium gifting combos with pens, calendars and more.
          </p>

          <p className={styles.subhead}>Why it&rsquo;s special</p>
          <ul className={styles.reasons}>
            {reasons.map((r) => (
              <li key={r}>
                <span className={styles.tick}>
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                {r}
              </li>
            ))}
          </ul>

          <div className={styles.also}>
            <p>
              <strong>Corporate gifts:</strong> custom-branded diaries, pens and keychains with your logo — ideal for
              gifting, events and promotions.
            </p>
          </div>

          <EnquireLink service="Undated Diaries (2027–2029)" className="btn btn-primary">
            Enquire about diaries <ArrowRight size={18} aria-hidden="true" />
          </EnquireLink>
        </Reveal>
      </div>
    </section>
  );
}
