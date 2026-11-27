/* From Uiverse.io by mobinkakei - https://uiverse.io/mobinkakei/cold-bat-89
 * MIT License, Copyright (c) mobinkakei (Mobeen)
 */
import styles from "./UiverseCtaButton.module.css";

interface UiverseCtaButtonProps {
  href: string;
  label: string;
  compact?: boolean;
}

const UiverseCtaButton = ({ href, label, compact = false }: UiverseCtaButtonProps) => (
  <a className={`${styles.cta} ${compact ? styles.compact : ""}`} href={href}>
    <span className={styles.label}>{label}</span>
    <span className={styles.arrow} aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 66 43" xmlns="http://www.w3.org/2000/svg">
        <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
          <path
            className={styles.one}
            d="M40 4 L44 0 L66 21.5 L44 43 L40 39 L57 21.5 Z"
            fill="#FFFFFF"
          />
          <path
            className={styles.two}
            d="M20 4 L24 0 L46 21.5 L24 43 L20 39 L37 21.5 Z"
            fill="#FFFFFF"
          />
          <path
            className={styles.three}
            d="M0 4 L4 0 L26 21.5 L4 43 L0 39 L17 21.5 Z"
            fill="#FFFFFF"
          />
        </g>
      </svg>
    </span>
  </a>
);

export default UiverseCtaButton;
